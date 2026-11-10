/**
 * Rotinas e Divisões Padrão do Treino Monstro
 */

export const PRESET_ROUTINE_ABC = {
    id: "preset-abc-monstro",
    name: "Treino ABC Monstro (Clássico)",
    type: "ABC",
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
        description: "Monte a quantidade de divisões que desejar de acordo com sua rotina.",
        suggestedDays: [
            { letter: "A", title: "Treino A" },
            { letter: "B", title: "Treino B" }
        ]
    }
];
