import { Platform } from 'react-native';
import type { Client, RegisterClientInput } from '../types/client';
import { PRESET_ROUTINES, type WorkoutPlan } from '../data/routines';

const base = (process.env.EXPO_PUBLIC_API_URL || `http://${Platform.OS === 'android' ? '10.0.2.2' : 'localhost'}:3333/api/v1`).replace(/\/$/, '');
let token = '';
export function setApiToken(value: string) { token = value; }
export async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  let response: Response;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    response = await fetch(base + path, {
      method,
      signal: controller.signal,
      headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    if (controller.signal.aborted) throw new Error('A API demorou para responder. Tente novamente.');
    throw new Error('Não foi possível conectar à API. Confira o endereço e a rede.');
  } finally {
    clearTimeout(timeout);
  }
  if (response.status === 204) return undefined as T;
  const raw = await response.text();
  let result: { error?: string } = {};
  try { result = raw ? JSON.parse(raw) : {}; } catch {
    throw new Error('Resposta inválida da API (HTTP ' + response.status + ').');
  }
  if (!response.ok) throw new Error(result.error || 'Falha na API (HTTP ' + response.status + ').');
  return result as T;
}
type Profile = { id: string; name: string; email: string; username?: string; sex?: Client['sexo']; objective?: Client['objetivo']; weightKg?: number; targetWeightKg?: number; heightCm?: number; createdAt: string; role: string; instructorId?: string };
function toClient(p: Profile): Client {
  return { id: p.id, role: p.role, nomeCompleto: p.name, usuario: p.username || p.email, email: p.email,
    sexo: p.sex || 'Outro', objetivo: p.objective || 'Hipertrofia', pesoKg: p.weightKg,
    metaPesoKg: p.targetWeightKg, alturaCm: p.heightCm, createdAt: p.createdAt, instructorId: p.instructorId };
}
export async function currentClient(): Promise<Client> {
  const { data } = await api<{ data: Profile }>('/profile');
  return toClient(data);
}
export async function loginApi(email: string, password: string) {
  const result = await api<{ token: string }>('/auth/login', 'POST', { email, password, client: 'mobile' });
  setApiToken(result.token);
  return result.token;
}
export async function registerApi(input: RegisterClientInput, role: 'free' | 'premium' | 'instructor' = 'free') {
  const result = await api<{ token: string }>('/auth/register', 'POST', {
    name: input.nomeCompleto, username: input.usuario, email: input.email, password: input.senha,
    role, client: 'mobile', sex: input.sexo, objective: input.objetivo, weightKg: input.pesoKg,
    targetWeightKg: input.metaPesoKg, heightCm: input.alturaCm,
  });
  setApiToken(result.token);
  return result.token;
}
type ServerPlan = { id: string; title: string; description: string; exercises: { exerciseId: string; sets: number; repetitions: number; restSeconds: number }[] };
export type WeightEntry = { id: string; pesoKg: number; recordedAt: string };
export type WorkoutHistoryItem = { id: string; clientId: string; planName: string; dayLetter: string; dayTitle: string; durationSeconds: number; totalSetsCompleted: number; completedAt: string };
export async function getWorkoutPlan(_id: string, instructorStudent = false): Promise<WorkoutPlan | null> {
  if (instructorStudent) {
    const { data: assigned } = await api<{ data: ServerPlan[] }>('/plans');
    if (!assigned.length) return null;
    return { id: 'assigned-instructor', name: 'Fichas do instrutor', type: 'CUSTOM', badge: 'Ficha',
      description: assigned[0].description,
      days: assigned.map((plan, index) => ({ letter: String(index + 1), title: plan.title,
        subtitle: plan.description, planId: plan.id, exerciseIds: plan.exercises.map(e => e.exerciseId),
        prescriptions: Object.fromEntries(plan.exercises.map(e => [e.exerciseId, {
          sets: e.sets, repetitions: e.repetitions, restSeconds: e.restSeconds,
        }])),
      })),
    };
  }
  void _id;
  const [{ data: selection }, { data: available }, { data: profile }] = await Promise.all([
    api<{ data: { routineId?: string; planId?: string } | null }>('/mobile/selection'),
    api<{ data: ServerPlan[] }>('/plans'), api<{ data: Profile }>('/profile'),
  ]);
  if (selection?.routineId) return PRESET_ROUTINES.find(p => p.id === selection.routineId) || null;
  const selected = profile.instructorId ? available : available.filter(p => p.id === selection?.planId);
  if (!selected.length) return null;
  return { id: profile.instructorId ? 'assigned-instructor' : selected[0].id,
    name: profile.instructorId ? 'Fichas do instrutor' : selected[0].title, type: 'CUSTOM', badge: 'Ficha',
    description: selected[0].description,
    days: selected.map((plan, index) => ({
      letter: String(index + 1), title: plan.title, subtitle: plan.description, planId: plan.id,
      exerciseIds: plan.exercises.map(e => e.exerciseId),
      prescriptions: Object.fromEntries(plan.exercises.map(e => [e.exerciseId, {
        sets: e.sets, repetitions: e.repetitions, restSeconds: e.restSeconds,
      }])),
    })) };
}
export async function saveWorkoutPlan(_id: string, plan: WorkoutPlan): Promise<void> {
  if (plan.id.startsWith('preset-')) {
    await api('/mobile/selection', 'PUT', { routineId: plan.id });
    return;
  }
  let id = plan.id;
  if (id.startsWith('custom-')) {
    const { data } = await api<{ data: ServerPlan }>('/plans', 'POST', { title: plan.name, description: plan.description,
      exercises: plan.days[0].exerciseIds.map(exerciseId => ({ exerciseId, sets: 3, repetitions: 12, restSeconds: 60, notes: '' })) });
    id = data.id;
  }
  await api('/mobile/selection', 'PUT', { planId: id });
}
export async function saveWorkoutHistory(id: string, entry: Omit<WorkoutHistoryItem, 'id' | 'clientId' | 'completedAt'>) {
  const plan = await getWorkoutPlan(id);
  if (!plan) throw new Error('Selecione uma ficha antes de registrar o treino.');
  let planId = plan.days.find(day => day.letter === entry.dayLetter)?.planId || plan.id;
  if (plan.id.startsWith('preset-')) {
    const { data } = await api<{ data: ServerPlan }>(`/routines/${plan.id}/activate`, 'POST', { dayLetter: entry.dayLetter });
    planId = data.id;
  }
  await api(`/plans/${planId}/sessions`, 'POST', { completedSets: entry.totalSetsCompleted, durationSeconds: entry.durationSeconds });
}
export async function getWorkoutHistory(_id: string): Promise<WorkoutHistoryItem[]> {
  void _id;
  const [{ data: sessions }, { data: plans }] = await Promise.all([
    api<{ data: { id: string; clientId: string; planId: string; durationSeconds: number; completedSets: number; completedAt: string }[] }>('/sessions'),
    api<{ data: ServerPlan[] }>('/plans'),
  ]);
  return sessions.map(s => {
    const plan = plans.find(p => p.id === s.planId);
    return { id: s.id, clientId: s.clientId, planName: plan?.title || 'Treino', dayLetter: '',
      dayTitle: plan?.title || 'Treino', durationSeconds: s.durationSeconds, totalSetsCompleted: s.completedSets, completedAt: s.completedAt };
  });
}
export async function recordClientWeight(_id: string, pesoKg: number) { void _id; await api('/weights', 'POST', { weightKg: pesoKg }); }
export async function getClientWeightHistory(_id: string): Promise<WeightEntry[]> {
  void _id;
  const { data } = await api<{ data: { id: string; weightKg: number; recordedAt: string }[] }>('/weights');
  return data.map(e => ({ id: e.id, pesoKg: e.weightKg, recordedAt: e.recordedAt }));
}
export async function getExerciseWeights(_id: string) { void _id; return (await api<{ data: Record<string, number> }>('/exercise-weights')).data; }
export async function saveExerciseWeights(_id: string, weights: Record<string, number>) { void _id; await api('/exercise-weights', 'PUT', { weights }); }

