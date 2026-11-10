/**
 * Banco de Dados de Exercícios do Treino Monstro
 * Contém os exercícios base divididos por grupo muscular com IDs de vídeo do YouTube.
 */
export const MUSCLE_GROUPS = {
    peito: { id: 'peito', name: 'Peito', icon: '💪' },
    costas: { id: 'costas', name: 'Costas', icon: '🏋️' },
    ombros: { id: 'ombros', name: 'Ombros', icon: '🛡️' },
    biceps: { id: 'biceps', name: 'Bíceps', icon: '🦾' },
    triceps: { id: 'triceps', name: 'Tríceps', icon: '⚡' },
    pernas: { id: 'pernas', name: 'Pernas', icon: '🦵' },
    gluteos: { id: 'gluteos', name: 'Glúteos', icon: '🍑' },
    abdomen: { id: 'abdomen', name: 'Abdômen', icon: '🧱' },
    cardio: { id: 'cardio', name: 'Cardio', icon: '🏃' },
    corpo_inteiro: { id: 'corpo_inteiro', name: 'Corpo Inteiro', icon: '🔥' }
};

export const exercisesDB = [
    // ================= PEITO =================
    {
        id: "supino-reto",
        name: "Supino Reto",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício clássico para desenvolvimento do peitoral.",
        videoLink: "EZMYCLKuGow",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "supino-inclinado",
        name: "Supino Inclinado",
        muscleGroup: "peito",
        charge: 0,
        description: "Trabalha a porção clavicular (superior) do peitoral.",
        videoLink: "SrqOu55lrYU",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "supino-declinado",
        name: "Supino Declinado",
        muscleGroup: "peito",
        charge: 0,
        description: "Ênfase na parte inferior do peitoral.",
        videoLink: "8iPEnn-ltC8",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "crucifixo-halteres",
        name: "Crucifixo com Halteres",
        muscleGroup: "peito",
        charge: 0,
        description: "Excelente para alongamento e isolamento do peitoral.",
        videoLink: "eozdVDA78K0",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "crossover",
        name: "Crossover",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício em polia mantendo tensão constante.",
        videoLink: "taI4XduLpTk",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "flexao-de-bracos",
        name: "Flexão de Braços",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício calistênico clássico para peito e tríceps.",
        videoLink: "IODxDxX7oi4",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },

    // ================= COSTAS =================
    {
        id: "barra-fixa",
        name: "Barra Fixa",
        muscleGroup: "costas",
        charge: 0,
        description: "Fortalecimento completo de dorsais e bíceps.",
        videoLink: "eGo4IYlbE5g",
        series: 4,
        repetitions: 8,
        imgPath: ""
    },
    {
        id: "puxada-frontal",
        name: "Puxada Frontal",
        muscleGroup: "costas",
        charge: 0,
        description: "Desenvolve a largura das costas no pulley.",
        videoLink: "CAwf7n6Luuc",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "remada-curvada",
        name: "Remada Curvada",
        muscleGroup: "costas",
        charge: 0,
        description: "Espessura para as costas e estabilidade de core.",
        videoLink: "vT2GjY_Umpw",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "levantamento-terra",
        name: "Levantamento Terra",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Exercício composto de força máxima para posterior e costas.",
        videoLink: "op9kVnSso6Q",
        series: 3,
        repetitions: 8,
        imgPath: ""
    },

    // ================= PERNAS =================
    {
        id: "agachamento-livre",
        name: "Agachamento Livre",
        muscleGroup: "pernas",
        charge: 0,
        description: "O rei dos exercícios de perna (quadríceps e glúteos).",
        videoLink: "aclHkVaku9U",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "leg-press",
        name: "Leg Press 45º",
        muscleGroup: "pernas",
        charge: 0,
        description: "Construção de massa em quadríceps com segurança lombar.",
        videoLink: "IZxyjW7MPJQ",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "stiff",
        name: "Stiff",
        muscleGroup: "pernas",
        charge: 0,
        description: "Foco intenso na cadeia posterior de coxas e glúteos.",
        videoLink: "1uDiW5--rAE",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "afundo",
        name: "Afundo / Passada",
        muscleGroup: "pernas",
        charge: 0,
        description: "Trabalho unilateral para equilíbrio e pernas de aço.",
        videoLink: "QOVaHwm-Q6U",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },

    // ================= GLÚTEOS =================
    {
        id: "elevacao-pelvica",
        name: "Elevação Pélvica",
        muscleGroup: "gluteos",
        charge: 0,
        description: "Principal exercício para ativação e força de glúteos.",
        videoLink: "LM8XHLYJoYs",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "coice-gluteo",
        name: "Coice de Glúteo no Cabo",
        muscleGroup: "gluteos",
        charge: 0,
        description: "Isolamento focado na porção superior do glúteo.",
        videoLink: "5aRHy5ZPjwk",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },

    // ================= OMBROS =================
    {
        id: "desenvolvimento-ombro",
        name: "Desenvolvimento de Ombros",
        muscleGroup: "ombros",
        charge: 0,
        description: "Construção de força e deltoides frontais/mediais.",
        videoLink: "B-aVuyhvLHU",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "elevacao-lateral",
        name: "Elevação Lateral",
        muscleGroup: "ombros",
        charge: 0,
        description: "O melhor exercício para alargar os deltoides laterais.",
        videoLink: "kDqklk1ZESo",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },

    // ================= BÍCEPS =================
    {
        id: "rosca-direta",
        name: "Rosca Direta com Barra",
        muscleGroup: "biceps",
        charge: 0,
        description: "Exercício clássico e essencial para pico de bíceps.",
        videoLink: "kwG2ipFRgfo",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "rosca-martelo",
        name: "Rosca Martelo",
        muscleGroup: "biceps",
        charge: 0,
        description: "Desenvolve o braquial e a espessura do antebraço.",
        videoLink: "zC3nLlEvin4",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },

    // ================= TRÍCEPS =================
    {
        id: "triceps-polia",
        name: "Tríceps na Polia",
        muscleGroup: "triceps",
        charge: 0,
        description: "Isolamento contínuo para as três cabeças do tríceps.",
        videoLink: "vB5OHsJ3EME",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },

    // ================= ABDÔMEN =================
    {
        id: "abdominal-tradicional",
        name: "Abdominal Tradicional",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Fortalecimento do reto abdominal.",
        videoLink: "1fbU_MkV7NE",
        series: 3,
        repetitions: 20,
        imgPath: ""
    },
    {
        id: "prancha",
        name: "Prancha Isométrica",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Fortalecimento de todo o core e estabilização.",
        videoLink: "pSHjTRCQxIw",
        series: 3,
        repetitions: 45, // segundos
        imgPath: ""
    },

    // ================= CARDIO =================
    {
        id: "corrida",
        name: "Corrida / Esteira",
        muscleGroup: "cardio",
        charge: 0,
        description: "Condicionamento aeróbico e resistência cardiovascular.",
        videoLink: "brFHyOtTwH4",
        series: 1,
        repetitions: 20, // minutos
        imgPath: ""
    },
    {
        id: "bicicleta",
        name: "Bicicleta Ergométrica",
        muscleGroup: "cardio",
        charge: 0,
        description: "Treino cardiovascular de baixo impacto nas articulações.",
        videoLink: "9FGilxCbdz8",
        series: 1,
        repetitions: 20, // minutos
        imgPath: ""
    },
    {
        id: "burpee",
        name: "Burpee",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Exercício metabólico de alta intensidade para o corpo todo.",
        videoLink: "TU8QYVW0gDU",
        series: 3,
        repetitions: 12,
        imgPath: ""
    }
];

// Compatibilidade com scripts globais se carregado via <script>
if (typeof window !== 'undefined') {
    window.exercisesDB = exercisesDB;
    window.MUSCLE_GROUPS = MUSCLE_GROUPS;
}
