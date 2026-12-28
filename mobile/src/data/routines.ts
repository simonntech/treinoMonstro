export interface WorkoutDay {
  letter: string;
  title: string;
  subtitle: string;
  exerciseIds: string[];
  planId?: string;
  prescriptions?: Record<string, { sets: number; repetitions: number; restSeconds: number }>;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  type: string;
  badge: string;
  description: string;
  days: WorkoutDay[];
}

export const PRESET_ROUTINES: WorkoutPlan[] = [
  {
    id: 'preset-abc-monstro',
    name: 'Treino ABC Monstro (Clássico)',
    type: 'ABC',
    badge: '⭐ Clássico',
    description:
      'Divisão clássica: Empurrar (Peito/Ombro/Tríceps), Puxar (Costas/Bíceps/Abdômen) e Pernas/Glúteos.',
    days: [
      {
        letter: 'A',
        title: 'Treino A: Peito, Ombros & Tríceps',
        subtitle: 'Foco em Empurrar (Push)',
        exerciseIds: [
          'supino-reto',
          'supino-inclinado',
          'desenvolvimento-ombro',
          'elevacao-lateral',
          'triceps-polia',
        ],
      },
      {
        letter: 'B',
        title: 'Treino B: Costas, Bíceps & Abdômen',
        subtitle: 'Foco em Puxar (Pull)',
        exerciseIds: [
          'puxada-frontal',
          'remada-curvada',
          'barra-fixa',
          'rosca-direta',
          'rosca-martelo',
          'prancha',
        ],
      },
      {
        letter: 'C',
        title: 'Treino C: Pernas, Glúteos & Core',
        subtitle: 'Foco em Membros Inferiores (Legs)',
        exerciseIds: [
          'agachamento-livre',
          'leg-press',
          'stiff',
          'elevacao-pelvica',
          'abdominal-tradicional',
        ],
      },
    ],
  },
  {
    id: 'preset-abcd-monstro',
    name: 'Treino ABCD Monstro (4 Dias)',
    type: 'ABCD',
    badge: '💪 Equilibrado',
    description:
      'Separação em 4 dias para equilibrar volume e intensidade sem sobrecarregar ombros e braços.',
    days: [
      {
        letter: 'A',
        title: 'Treino A: Peito & Tríceps',
        subtitle: 'Peitoral completo e extensão de tríceps',
        exerciseIds: [
          'supino-reto',
          'supino-inclinado-halteres',
          'crucifixo-halteres',
          'crossover',
          'triceps-polia',
          'triceps-corda',
        ],
      },
      {
        letter: 'B',
        title: 'Treino B: Costas & Bíceps',
        subtitle: 'Largura, espessura dorsal e bíceps',
        exerciseIds: [
          'puxada-frontal',
          'remada-curvada',
          'remada-baixa',
          'pulldown-corda',
          'rosca-direta',
          'rosca-martelo',
        ],
      },
      {
        letter: 'C',
        title: 'Treino C: Pernas Completo',
        subtitle: 'Quadríceps, posteriores e glúteos',
        exerciseIds: ['agachamento-livre', 'leg-press', 'stiff', 'elevacao-pelvica'],
      },
      {
        letter: 'D',
        title: 'Treino D: Ombros & Core',
        subtitle: 'Deltoides completos e abdômen',
        exerciseIds: [
          'desenvolvimento-ombro',
          'elevacao-lateral',
          'prancha',
          'abdominal-tradicional',
        ],
      },
    ],
  },
  {
    id: 'preset-ab-upper-lower',
    name: 'Upper / Lower (AB)',
    type: 'AB',
    badge: '⚡ Prático',
    description: 'Superior e Inferior, ideal para quem treina 2 a 4 dias por semana.',
    days: [
      {
        letter: 'A',
        title: 'Treino A: Membros Superiores',
        subtitle: 'Peito, Costas, Ombros e Braços',
        exerciseIds: [
          'supino-reto',
          'puxada-frontal',
          'desenvolvimento-ombro',
          'rosca-direta',
          'triceps-corda',
        ],
      },
      {
        letter: 'B',
        title: 'Treino B: Membros Inferiores & Core',
        subtitle: 'Pernas, Glúteos e Abdômen',
        exerciseIds: [
          'agachamento-livre',
          'leg-press',
          'stiff',
          'elevacao-pelvica',
          'prancha',
        ],
      },
    ],
  },
];
