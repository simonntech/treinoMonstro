import { Platform } from 'react-native';
import { EXERCISES_DB } from './exercises';
import { remoteExerciseSeed } from './remoteExerciseSeed';

const apiBase = (process.env.EXPO_PUBLIC_API_URL || `http://${Platform.OS === 'android' ? '10.0.2.2' : 'localhost'}:3333/api/v1`).replace(/\/$/, '');
const origin = apiBase.replace(/\/api\/v1$/, '');
type RemoteExercise = typeof remoteExerciseSeed[number];
const images = new Map(remoteExerciseSeed.map(e => [e.id, e]));
function imageUrl(value: string) { return /^https?:\/\//i.test(value) ? value : origin + '/' + value.replace(/^\//, ''); }
export function remoteExerciseImage(id: string, female: boolean) {
  const exercise = images.get(id);
  if (!exercise) return null;
  return { uri: imageUrl(female ? exercise.femaleImage : exercise.image), cache: 'force-cache' as const };
}
export async function syncRemoteExercises() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(apiBase + '/exercises', { signal: controller.signal });
    if (!response.ok) return;
    const result = await response.json() as { data: RemoteExercise[] };
    const groups: Record<string, string> = { 'Peito':'peito', 'Costas':'costas', 'Ombros':'ombros', 'Bíceps':'biceps', 'Bíceps e antebraço':'biceps', 'Tríceps':'triceps', 'Pernas':'pernas', 'Glúteos':'gluteos', 'Panturrilhas':'panturrilhas', 'Abdômen':'abdomen', 'Cardio e funcional':'cardio' };
    for (const item of result.data) {
      if (!item.id || !item.image || !item.femaleImage) continue;
      const normalized = { ...item, muscleGroup: groups[item.muscleGroup] || item.muscleGroup, series: 3, repetitions: 12, description: item.description || item.name };
      images.set(item.id, normalized);
      const index = EXERCISES_DB.findIndex(e => e.id === item.id);
      if (index < 0) EXERCISES_DB.push(normalized);
      else EXERCISES_DB[index] = { ...EXERCISES_DB[index], ...normalized };
    }
  } catch { /* Keep the bundled metadata when offline. */ }
  finally { clearTimeout(timeout); }
}
