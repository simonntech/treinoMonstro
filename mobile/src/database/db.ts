import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import { Client, RegisterClientInput } from '../types/client';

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
      altura_cm REAL,
      objetivo TEXT NOT NULL DEFAULT 'Hipertrofia',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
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
    alturaCm: row.altura_cm !== null && row.altura_cm !== undefined ? Number(row.altura_cm) : undefined,
    objetivo: (row.objetivo as Client['objetivo']) || 'Hipertrofia',
    createdAt: String(row.created_at),
  };
}

export async function createClient(input: RegisterClientInput): Promise<Client> {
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
      telefone, data_nascimento, peso_kg, altura_cm, objetivo
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.nomeCompleto.trim(),
      normalizedUser,
      normalizedEmail,
      senhaHash,
      input.sexo,
      input.telefone?.trim() || null,
      input.dataNascimento?.trim() || null,
      input.pesoKg ?? null,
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
