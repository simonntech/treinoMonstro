import { remoteExerciseSeed } from './remoteExerciseSeed';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  series: number;
  repetitions: number;
  description: string;
}

export const MUSCLE_GROUPS: Record<string, { id: string; name: string; icon: string }> = {
  peito: { id: 'peito', name: 'Peito', icon: '💪' },
  costas: { id: 'costas', name: 'Costas', icon: '🏋️' },
  ombros: { id: 'ombros', name: 'Ombros & Trapézio', icon: '🛡️' },
  biceps: { id: 'biceps', name: 'Bíceps & Antebraço', icon: '🦾' },
  triceps: { id: 'triceps', name: 'Tríceps', icon: '⚡' },
  pernas: { id: 'pernas', name: 'Pernas & Coxas', icon: '🦵' },
  gluteos: { id: 'gluteos', name: 'Glúteos', icon: '🍑' },
  panturrilhas: { id: 'panturrilhas', name: 'Panturrilhas', icon: '🦶' },
  abdomen: { id: 'abdomen', name: 'Abdômen & Core', icon: '🧱' },
  cardio: { id: 'cardio', name: 'Cardio & Funcional', icon: '🏃' },
};

export const EXERCISES_DB: Exercise[] = [
  // Peito
  {
    id: 'supino-reto',
    name: 'Supino Reto com Barra',
    muscleGroup: 'peito',
    series: 4,
    repetitions: 10,
    description: 'Exercício clássico construtor de massa e força para o peitoral maior.',
  },
  {
    id: 'supino-inclinado',
    name: 'Supino Inclinado com Barra',
    muscleGroup: 'peito',
    series: 4,
    repetitions: 10,
    description: 'Foco na porção clavicular (superior) do peitoral maior.',
  },
  {
    id: 'supino-inclinado-halteres',
    name: 'Supino Inclinado com Halteres',
    muscleGroup: 'peito',
    series: 4,
    repetitions: 12,
    description: 'Maior amplitude de movimento para a parte superior do peitoral.',
  },
  {
    id: 'crucifixo-halteres',
    name: 'Crucifixo com Halteres',
    muscleGroup: 'peito',
    series: 3,
    repetitions: 12,
    description: 'Isolamento com alongamento profundo das fibras peitorais.',
  },
  {
    id: 'crossover',
    name: 'Crossover na Polia',
    muscleGroup: 'peito',
    series: 3,
    repetitions: 15,
    description: 'Tensão constante no peitoral durante toda a execução.',
  },

  // Costas
  {
    id: 'puxada-frontal',
    name: 'Puxada Frontal (Pulley)',
    muscleGroup: 'costas',
    series: 4,
    repetitions: 10,
    description: 'Desenvolvimento da largura das costas (latíssimo do dorso).',
  },
  {
    id: 'remada-curvada',
    name: 'Remada Curvada com Barra',
    muscleGroup: 'costas',
    series: 4,
    repetitions: 10,
    description: 'Construtor de espessura e força para toda a região dorsal.',
  },
  {
    id: 'remada-baixa',
    name: 'Remada Baixa (Triângulo)',
    muscleGroup: 'costas',
    series: 3,
    repetitions: 12,
    description: 'Foco no miolo das costas e romboides.',
  },
  {
    id: 'barra-fixa',
    name: 'Barra Fixa',
    muscleGroup: 'costas',
    series: 3,
    repetitions: 8,
    description: 'Exercício composto clássico com peso corporal para dorsais.',
  },
  {
    id: 'pulldown-corda',
    name: 'Pulldown com Corda',
    muscleGroup: 'costas',
    series: 3,
    repetitions: 12,
    description: 'Isolamento de dorsal sem sobrecarga nos bíceps.',
  },

  // Ombros
  {
    id: 'desenvolvimento-ombro',
    name: 'Desenvolvimento com Halteres',
    muscleGroup: 'ombros',
    series: 4,
    repetitions: 10,
    description: 'Base para força e volume dos deltoides anteriores e mediais.',
  },
  {
    id: 'elevacao-lateral',
    name: 'Elevação Lateral',
    muscleGroup: 'ombros',
    series: 4,
    repetitions: 12,
    description: 'Isolamento para deltoide lateral, dando aspecto de ombros largos.',
  },

  // Bíceps
  {
    id: 'rosca-direta',
    name: 'Rosca Direta com Barra',
    muscleGroup: 'biceps',
    series: 3,
    repetitions: 10,
    description: 'Exercício principal para massa e força do bíceps braquial.',
  },
  {
    id: 'rosca-martelo',
    name: 'Rosca Martelo',
    muscleGroup: 'biceps',
    series: 3,
    repetitions: 12,
    description: 'Trabalha braquial e braquiorradial, dando espessura ao braço.',
  },

  // Tríceps
  {
    id: 'triceps-polia',
    name: 'Tríceps na Polia (Barra)',
    muscleGroup: 'triceps',
    series: 3,
    repetitions: 12,
    description: 'Isolamento clássico para as cabeças lateral e medial do tríceps.',
  },
  {
    id: 'triceps-corda',
    name: 'Tríceps Corda',
    muscleGroup: 'triceps',
    series: 3,
    repetitions: 12,
    description: 'Permite abertura no final do movimento para contração máxima.',
  },

  // Pernas & Glúteos
  {
    id: 'agachamento-livre',
    name: 'Agachamento Livre',
    muscleGroup: 'pernas',
    series: 4,
    repetitions: 10,
    description: 'O rei dos exercícios para quadríceps, glúteos e core.',
  },
  {
    id: 'leg-press',
    name: 'Leg Press 45°',
    muscleGroup: 'pernas',
    series: 4,
    repetitions: 12,
    description: 'Alto volume e carga segura para membros inferiores.',
  },
  {
    id: 'stiff',
    name: 'Stiff com Barra',
    muscleGroup: 'pernas',
    series: 4,
    repetitions: 10,
    description: 'Foco intenso em posteriores de coxa e glúteos.',
  },
  {
    id: 'elevacao-pelvica',
    name: 'Elevação Pélvica',
    muscleGroup: 'gluteos',
    series: 4,
    repetitions: 12,
    description: 'Principal exercício para força e hipertrofia dos glúteos.',
  },

  // Abdômen
  {
    id: 'prancha',
    name: 'Prancha Isométrica',
    muscleGroup: 'abdomen',
    series: 3,
    repetitions: 45,
    description: 'Fortalecimento profundo do core e estabilidade lombar (segundos).',
  },
  {
    id: 'abdominal-tradicional',
    name: 'Abdominal Supra',
    muscleGroup: 'abdomen',
    series: 3,
    repetitions: 20,
    description: 'Foco na porção superior do reto abdominal.',
  },
];

for (const exercise of remoteExerciseSeed) {
  if (!EXERCISES_DB.some(e => e.id === exercise.id)) EXERCISES_DB.push(exercise);
}

export function getExerciseById(id: string): Exercise {
  return (
    EXERCISES_DB.find((e) => e.id === id) || {
      id,
      name: id,
      muscleGroup: 'peito',
      series: 3,
      repetitions: 12,
      description: '',
    }
  );
}
