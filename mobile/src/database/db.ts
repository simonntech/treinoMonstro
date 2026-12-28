import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import { Client, RegisterClientInput } from '../types/client';
import { WorkoutPlan } from '../data/routines';

let dbInstance: SQLite.SQLiteDatabase | null = null;

async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbInstance) {
    dbInstance = await SQLite.openDatabaseAsync('treinomonstro.db');
  }
  return dbInstance;
}

export async function hashPassword(password: string): Promise<string> {
  return await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    `treinoMonstro_salt_${password}`
  );
}

export async function initDatabase(): Promise<void> {
  const db = await getDb();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_completo TEXT NOT NULL,
      usuario TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      senha_hash TEXT NOT NULL,
      sexo TEXT NOT NULL,
      telefone TEXT,
      data_nascimento TEXT,
      peso_kg REAL,
      meta_peso_kg REAL,
      altura_cm REAL,
      objetivo TEXT NOT NULL DEFAULT 'Hipertrofia',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS workout_plans (
      client_id INTEGER PRIMARY KEY,
      plan_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      badge TEXT NOT NULL,
      description TEXT NOT NULL,
      days_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS workout_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id INTEGER NOT NULL,
      plan_name TEXT NOT NULL,
      day_letter TEXT NOT NULL,
      day_title TEXT NOT NULL,
      duration_seconds INTEGER NOT NULL,
      total_sets_completed INTEGER NOT NULL,
      completed_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS exercise_weights (
      client_id INTEGER NOT NULL,
      exercise_id TEXT NOT NULL,
      weight_kg REAL NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (client_id, exercise_id)
    );
    CREATE TABLE IF NOT EXISTS weight_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id INTEGER NOT NULL,
      peso_kg REAL NOT NULL,
      recorded_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  const columns = await db.getAllAsync<{ name: string }>('PRAGMA table_info(clientes)');
  if (!columns.some((column) => column.name === 'meta_peso_kg')) {
    await db.execAsync('ALTER TABLE clientes ADD COLUMN meta_peso_kg REAL');
  }
}

function mapRowToClient(row: Record<string, unknown>): Client {
  return {
    id: Number(row.id),
    nomeCompleto: String(row.nome_completo),
    usuario: String(row.usuario),
    email: String(row.email),
    sexo: row.sexo as Client['sexo'],
    telefone: row.telefone ? String(row.telefone) : undefined,
    dataNascimento: row.data_nascimento ? String(row.data_nascimento) : undefined,
    pesoKg: row.peso_kg !== null && row.peso_kg !== undefined ? Number(row.peso_kg) : undefined,
    metaPesoKg: row.meta_peso_kg !== null && row.meta_peso_kg !== undefined ? Number(row.meta_peso_kg) : undefined,
    alturaCm: row.altura_cm !== null && row.altura_cm !== undefined ? Number(row.altura_cm) : undefined,
    objetivo: (row.objetivo as Client['objetivo']) || 'Hipertrofia',
    createdAt: String(row.created_at),
  };
}

export async function createClient(input: RegisterClientInput): Promise<Client> {
  if (
    input.senha.length < 8 ||
    !/[A-Z]/.test(input.senha) ||
    !/[^A-Za-z0-9]/.test(input.senha) ||
    /^\d+$/.test(input.senha) ||
    /\d{4,}/.test(input.senha)
  ) {
    throw new Error('A senha deve ter 8 caracteres, maiúscula e caractere especial, sem sequência numérica.');
  }
  const db = await getDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const normalizedUser = input.usuario.trim().toLowerCase();

  const existing = await db.getFirstAsync<{ id: number; email: string; usuario: string }>(
    'SELECT id, email, usuario FROM clientes WHERE LOWER(email) = ? OR LOWER(usuario) = ?',
    [normalizedEmail, normalizedUser]
  );

  if (existing) {
    if (existing.email.toLowerCase() === normalizedEmail) {
      throw new Error('Este e-mail já está cadastrado.');
    }
    throw new Error('Este nome de usuário já está em uso.');
  }

  const senhaHash = await hashPassword(input.senha);

  const result = await db.runAsync(
    `INSERT INTO clientes (
      nome_completo, usuario, email, senha_hash, sexo,
      telefone, data_nascimento, peso_kg, meta_peso_kg, altura_cm, objetivo
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.nomeCompleto.trim(),
      normalizedUser,
      normalizedEmail,
      senhaHash,
      input.sexo,
      input.telefone?.trim() || null,
      input.dataNascimento?.trim() || null,
      input.pesoKg ?? null,
      input.metaPesoKg ?? null,
      input.alturaCm ?? null,
      input.objetivo,
    ]
  );

  const created = await getClientById(result.lastInsertRowId);
  if (!created) {
    throw new Error('Erro ao recuperar cliente após cadastro.');
  }
  return created;
}

export async function authenticateClient(
  identificador: string,
  senha: string
): Promise<Client | null> {
  const db = await getDb();
  const normalized = identificador.trim().toLowerCase();
  const senhaHash = await hashPassword(senha);

  const row = await db.getFirstAsync<Record<string, unknown>>(
    `SELECT * FROM clientes
     WHERE (LOWER(email) = ? OR LOWER(usuario) = ?) AND senha_hash = ?`,
    [normalized, normalized, senhaHash]
  );

  if (!row) {
    return null;
  }

  return mapRowToClient(row);
}

export async function getClientById(id: number): Promise<Client | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Record<string, unknown>>(
    'SELECT * FROM clientes WHERE id = ?',
    [id]
  );
  return row ? mapRowToClient(row) : null;
}

export interface WeightEntry { id: number; pesoKg: number; recordedAt: string }

export async function recordClientWeight(clientId: number, pesoKg: number): Promise<void> {
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync('INSERT INTO weight_history (client_id, peso_kg) VALUES (?, ?)', [clientId, pesoKg]);
    await db.runAsync('UPDATE clientes SET peso_kg = ? WHERE id = ?', [pesoKg, clientId]);
  });
}

export async function getClientWeightHistory(clientId: number): Promise<WeightEntry[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<Record<string, unknown>>(
    'SELECT id, peso_kg, recorded_at FROM weight_history WHERE client_id = ? ORDER BY recorded_at DESC LIMIT 20',
    [clientId]
  );
  return rows.map((row) => ({ id: Number(row.id), pesoKg: Number(row.peso_kg), recordedAt: String(row.recorded_at) }));
}

export async function updateClientProfile(
  id: number,
  updates: Partial<Pick<Client, 'nomeCompleto' | 'telefone' | 'dataNascimento' | 'pesoKg' | 'alturaCm' | 'objetivo' | 'sexo'>>
): Promise<Client> {
  const db = await getDb();
  await db.runAsync(
    `UPDATE clientes SET
      nome_completo = COALESCE(?, nome_completo),
      telefone = COALESCE(?, telefone),
      data_nascimento = COALESCE(?, data_nascimento),
      peso_kg = COALESCE(?, peso_kg),
      altura_cm = COALESCE(?, altura_cm),
      objetivo = COALESCE(?, objetivo),
      sexo = COALESCE(?, sexo)
    WHERE id = ?`,
    [
      updates.nomeCompleto ?? null,
      updates.telefone ?? null,
      updates.dataNascimento ?? null,
      updates.pesoKg ?? null,
      updates.alturaCm ?? null,
      updates.objetivo ?? null,
      updates.sexo ?? null,
      id,
    ]
  );
  const updated = await getClientById(id);
  if (!updated) {
    throw new Error('Cliente não encontrado.');
  }
  return updated;
}

export async function listAllClients(): Promise<Client[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM clientes ORDER BY created_at DESC'
  );
  return rows.map(mapRowToClient);
}

export interface WorkoutHistoryItem {
  id: number;
  clientId: number;
  planName: string;
  dayLetter: string;
  dayTitle: string;
  durationSeconds: number;
  totalSetsCompleted: number;
  completedAt: string;
}

export async function saveWorkoutPlan(clientId: number, plan: WorkoutPlan): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO workout_plans (client_id, plan_id, name, type, badge, description, days_json, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(client_id) DO UPDATE SET
       plan_id = excluded.plan_id,
       name = excluded.name,
       type = excluded.type,
       badge = excluded.badge,
       description = excluded.description,
       days_json = excluded.days_json,
       updated_at = datetime('now')`,
    [
      clientId,
      plan.id,
      plan.name,
      plan.type,
      plan.badge,
      plan.description,
      JSON.stringify(plan.days),
    ]
  );
}

export async function getWorkoutPlan(clientId: number): Promise<WorkoutPlan | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Record<string, unknown>>(
    'SELECT * FROM workout_plans WHERE client_id = ?',
    [clientId]
  );
  if (!row) return null;
  return {
    id: String(row.plan_id),
    name: String(row.name),
    type: String(row.type),
    badge: String(row.badge),
    description: String(row.description),
    days: JSON.parse(String(row.days_json)),
  };
}

export async function saveWorkoutHistory(
  clientId: number,
  entry: Omit<WorkoutHistoryItem, 'id' | 'clientId' | 'completedAt'>
): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO workout_history (
      client_id, plan_name, day_letter, day_title, duration_seconds, total_sets_completed
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      clientId,
      entry.planName,
      entry.dayLetter,
      entry.dayTitle,
      entry.durationSeconds,
      entry.totalSetsCompleted,
    ]
  );
}

export async function getWorkoutHistory(clientId: number): Promise<WorkoutHistoryItem[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<Record<string, unknown>>(
    'SELECT * FROM workout_history WHERE client_id = ? ORDER BY completed_at DESC LIMIT 20',
    [clientId]
  );
  return rows.map((row) => ({
    id: Number(row.id),
    clientId: Number(row.client_id),
    planName: String(row.plan_name),
    dayLetter: String(row.day_letter),
    dayTitle: String(row.day_title),
    durationSeconds: Number(row.duration_seconds),
    totalSetsCompleted: Number(row.total_sets_completed),
    completedAt: String(row.completed_at),
  }));
}

export async function getExerciseWeights(
  clientId: number
): Promise<Record<string, number>> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ exercise_id: string; weight_kg: number }>(
    'SELECT exercise_id, weight_kg FROM exercise_weights WHERE client_id = ?',
    [clientId]
  );
  const map: Record<string, number> = {};
  for (const row of rows) {
    map[row.exercise_id] = Number(row.weight_kg);
  }
  return map;
}

export async function saveExerciseWeights(
  clientId: number,
  weights: Record<string, number>
): Promise<void> {
  const db = await getDb();
  for (const [exerciseId, weightKg] of Object.entries(weights)) {
    if (Number.isFinite(weightKg) && weightKg >= 0) {
      await db.runAsync(
        `INSERT INTO exercise_weights (client_id, exercise_id, weight_kg, updated_at)
         VALUES (?, ?, ?, datetime('now'))
         ON CONFLICT(client_id, exercise_id) DO UPDATE SET
           weight_kg = excluded.weight_kg,
           updated_at = datetime('now')`,
        [clientId, exerciseId, weightKg]
      );
    }
  }
}
