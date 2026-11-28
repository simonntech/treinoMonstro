/**
 * Rotinas e Divisões Padrão do Treino Monstro
 */

export const PRESET_ROUTINE_ABC = {
    id: "preset-abc-monstro",
    name: "Treino ABC Monstro (Clássico)",
    type: "ABC",
    badge: "⭐ Clássico",
    icon: "🔥",
    description: "Divisão clássica e consagrada: Empurrar (Peito/Ombro/Tríceps), Puxar (Costas/Bíceps/Abdômen) e Pernas/Glúteos.",
    isPreset: true,
    createdAt: new Date().toISOString(),
    days: [
        {
            letter: "A",
            title: "Treino A: Peito, Ombros & Tríceps",
            subtitle: "Foco em Empurrar (Push)",
            exerciseIds: [
                "supino-reto",
                "supino-inclinado",
                "desenvolvimento-ombro",
                "elevacao-lateral",
                "triceps-polia"
            ]
        },
        {
            letter: "B",
            title: "Treino B: Costas, Bíceps & Abdômen",
            subtitle: "Foco em Puxar (Pull)",
            exerciseIds: [
                "puxada-frontal",
                "remada-curvada",
                "barra-fixa",
                "rosca-direta",
                "rosca-martelo",
                "prancha"
            ]
        },
        {
            letter: "C",
            title: "Treino C: Pernas, Glúteos & Core",
            subtitle: "Foco em Membros Inferiores (Legs)",
            exerciseIds: [
                "agachamento-livre",
                "leg-press",
                "stiff",
                "elevacao-pelvica",
                "abdominal-tradicional"
            ]
        }
    ]
};

export const PRESET_ROUTINE_ABCD = {
    id: "preset-abcd-monstro",
    name: "Treino ABCD Monstro (4 Dias)",
    type: "ABCD",
    badge: "💪 Equilibrado",
    icon: "⚡",
    description: "Separação em 4 dias para equilibrar volume e intensidade sem sobrecarregar os ombros e braços.",
    isPreset: true,
    createdAt: new Date().toISOString(),
    days: [
        {
            letter: "A",
            title: "Treino A: Peito & Tríceps",
            subtitle: "Peitoral completo e extensão de tríceps",
            exerciseIds: [
                "supino-reto",
                "supino-inclinado-halteres",
                "crucifixo-halteres",
                "crossover",
                "triceps-polia",
                "triceps-corda"
            ]
        },
        {
            letter: "B",
            title: "Treino B: Costas & Bíceps",
            subtitle: "Largura, espessura dorsal e bíceps",
            exerciseIds: [
                "puxada-frontal",
                "remada-curvada",
                "remada-baixa",
                "pulldown-corda",
                "rosca-direta",
                "rosca-martelo"
            ]
        },
        {
            letter: "C",
            title: "Treino C: Pernas & Panturrilhas",
            subtitle: "Quadríceps, posterior e gêmeos",
            exerciseIds: [
                "agachamento-livre",
                "leg-press",
                "cadeira-extensora",
                "mesa-flexora",
                "stiff",
                "panturrilha-em-pe"
            ]
        },
        {
            letter: "D",
            title: "Treino D: Ombros, Trapézio & Abdômen",
            subtitle: "Deltoides 3D e core fortalecido",
            exerciseIds: [
                "desenvolvimento-halteres",
                "elevacao-lateral",
                "elevacao-frontal",
                "crucifixo-inverso",
                "encolhimento-trapezio",
                "abdominal-polia"
            ]
        }
    ]
};

export const PRESET_ROUTINE_ABCDE = {
    id: "preset-abcde-monstro",
    name: "Treino ABCDE Monstro (5 Dias)",
    type: "ABCDE",
    badge: "🏆 Hipertrofia",
    icon: "🦍",
    description: "Foco máximo por grupamento muscular isolado de segunda a sexta-feira, ideal para alto volume.",
    isPreset: true,
    createdAt: new Date().toISOString(),
    days: [
        {
            letter: "A",
            title: "Treino A: Peito & Abdômen",
            subtitle: "Peitoral completo e core",
            exerciseIds: [
                "supino-reto",
                "supino-inclinado-halteres",
                "peck-deck",
                "crossover",
                "abdominal-infra",
                "prancha"
            ]
        },
        {
            letter: "B",
            title: "Treino B: Costas & Lombar",
            subtitle: "Dorsais completos e eretores",
            exerciseIds: [
                "barra-fixa",
                "puxada-frontal",
                "remada-curvada",
                "remada-serrote",
                "pulldown-corda",
                "hiperextensao-lombar"
            ]
        },
        {
            letter: "C",
            title: "Treino C: Pernas Completo",
            subtitle: "Quadríceps, posterior, glúteos e panturrilha",
            exerciseIds: [
                "agachamento-livre",
                "leg-press",
                "cadeira-extensora",
                "mesa-flexora",
                "stiff",
                "elevacao-pelvica",
                "panturrilha-sentado"
            ]
        },
        {
            letter: "D",
            title: "Treino D: Ombros & Trapézio",
            subtitle: "Deltoides anterior, lateral, posterior e trapézio",
            exerciseIds: [
                "desenvolvimento-ombro",
                "elevacao-lateral",
                "elevacao-lateral-polia",
                "face-pull",
                "remada-alta",
                "encolhimento-trapezio"
            ]
        },
        {
            letter: "E",
            title: "Treino E: Braços (Bíceps & Tríceps)",
            subtitle: "Treino dedicado de braços",
            exerciseIds: [
                "rosca-direta",
                "rosca-scott",
                "rosca-martelo",
                "triceps-testa",
                "triceps-corda",
                "triceps-frances"
            ]
        }
    ]
};

export const PRESET_ROUTINE_AB = {
    id: "preset-ab-monstro",
    name: "Treino AB Monstro (Upper / Lower)",
    type: "AB",
    badge: "⏱️ Prático",
    icon: "🎯",
    description: "Divisão Superior e Inferior. Perfeita para quem treina 2x a 4x na semana com alta frequência.",
    isPreset: true,
    createdAt: new Date().toISOString(),
    days: [
        {
            letter: "A",
            title: "Treino A: Membros Superiores (Upper)",
            subtitle: "Peito, costas, ombros e braços",
            exerciseIds: [
                "supino-reto",
                "puxada-frontal",
                "desenvolvimento-halteres",
                "remada-baixa",
                "rosca-direta",
                "triceps-corda"
            ]
        },
        {
            letter: "B",
            title: "Treino B: Membros Inferiores & Core (Lower)",
            subtitle: "Pernas, glúteos, panturrilha e abdômen",
            exerciseIds: [
                "agachamento-livre",
                "leg-press",
                "stiff",
                "cadeira-extensora",
                "panturrilha-em-pe",
                "prancha"
            ]
        }
    ]
};

export const PRESET_ROUTINES = [
    PRESET_ROUTINE_ABC,
    PRESET_ROUTINE_ABCD,
    PRESET_ROUTINE_ABCDE,
    PRESET_ROUTINE_AB
];

export const ROUTINE_TEMPLATES = [
    {
        type: "ABC",
        name: "Divisão ABC (3 Dias)",
        description: "Ideal para treinar 3 a 6 dias na semana com ótimo descanso e frequência.",
        suggestedDays: [
            { letter: "A", title: "Treino A: Peito, Ombros e Tríceps" },
            { letter: "B", title: "Treino B: Costas e Bíceps" },
            { letter: "C", title: "Treino C: Pernas e Glúteos" }
        ]
    },
    {
        type: "ABCD",
        name: "Divisão ABCD (4 Dias)",
        description: "Excelente separação para treinar 4 dias na semana com volume otimizado.",
        suggestedDays: [
            { letter: "A", title: "Treino A: Peito e Tríceps" },
            { letter: "B", title: "Treino B: Costas e Bíceps" },
            { letter: "C", title: "Treino C: Pernas Completo" },
            { letter: "D", title: "Treino D: Ombros, Trapézio e Abdômen" }
        ]
    },
    {
        type: "ABCDE",
        name: "Divisão ABCDE (5 Dias)",
        description: "Foco máximo de hipertrofia por grupo isolado para quem treina de 2ª a 6ª.",
        suggestedDays: [
            { letter: "A", title: "Treino A: Peito e Abdômen" },
            { letter: "B", title: "Treino B: Costas e Lombar" },
            { letter: "C", title: "Treino C: Pernas (Quadríceps e Glúteos)" },
            { letter: "D", title: "Treino D: Ombros e Trapézio" },
            { letter: "E", title: "Treino E: Braços (Bíceps e Tríceps)" }
        ]
    },
    {
        type: "AB",
        name: "Divisão Upper / Lower (AB)",
        description: "Superior e Inferior, ótima para 2 ou 4 dias por semana.",
        suggestedDays: [
            { letter: "A", title: "Treino A: Membros Superiores (Upper)" },
            { letter: "B", title: "Treino B: Membros Inferiores e Core (Lower)" }
        ]
    },
    {
        type: "CUSTOM",
        name: "Treino Personalizado",
        description: "Monte a sua divisão livremente de acordo com sua rotina.",
        suggestedDays: [
            { letter: "A", title: "Treino A" },
            { letter: "B", title: "Treino B" }
        ]
    }
];
