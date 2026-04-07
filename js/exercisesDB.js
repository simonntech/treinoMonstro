const exercisesDB = [
  // ================= PEITO =================
  {
    id: "supino-reto",
    name: "Supino Reto",
    muscleGroup: "peito",
    charge: 0,
    description: "Exercício clássico para desenvolvimento do peitoral.",
    videoLink: "EZMYCLKuGow",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "supino-inclinado",
    name: "Supino Inclinado",
    muscleGroup: "peito",
    charge: 0,
    description: "Trabalha a parte superior do peitoral.",
    videoLink: "SrqOu55lrYU",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "supino-declinado",
    name: "Supino Declinado",
    muscleGroup: "peito",
    charge: 0,
    description: "Ênfase na parte inferior do peitoral.",
    videoLink: "8iPEnn-ltC8",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "crucifixo-halteres",
    name: "Crucifixo com Halteres",
    muscleGroup: "peito",
    charge: 0,
    description: "Isolamento do peitoral.",
    videoLink: "eozdVDA78K0",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "crossover",
    name: "Crossover",
    muscleGroup: "peito",
    charge: 0,
    description: "Exercício em polia para peitoral.",
    videoLink: "taI4XduLpTk",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "flexao-de-bracos",
    name: "Flexão de Braços",
    muscleGroup: "peito",
    charge: 0,
    description: "Exercício com peso corporal.",
    videoLink: "IODxDxX7oi4",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },

  // ================= COSTAS =================
  {
    id: "barra-fixa",
    name: "Barra Fixa",
    muscleGroup: "costas",
    charge: 0,
    description: "Fortalecimento das costas e braços.",
    videoLink: "eGo4IYlbE5g",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "puxada-frontal",
    name: "Puxada Frontal",
    muscleGroup: "costas",
    charge: 0,
    description: "Exercício para dorsais.",
    videoLink: "CAwf7n6Luuc",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "remada-curvada",
    name: "Remada Curvada",
    muscleGroup: "costas",
    charge: 0,
    description: "Trabalha toda a região dorsal.",
    videoLink: "vT2GjY_Umpw",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "levantamento-terra",
    name: "Levantamento Terra",
    muscleGroup: "corpo_inteiro",
    charge: 0,
    description: "Exercício composto para todo o corpo.",
    videoLink: "op9kVnSso6Q",
    done: false,
    series: 3,
    repetitions: 10,
    imgPath: ""
  },

  // ================= PERNAS =================
  {
    id: "agachamento-livre",
    name: "Agachamento Livre",
    muscleGroup: "pernas",
    charge: 0,
    description: "Principal exercício para pernas.",
    videoLink: "aclHkVaku9U",
    done: false,
    series: 3,
    repetitions: 10,
    imgPath: ""
  },
  {
    id: "leg-press",
    name: "Leg Press",
    muscleGroup: "pernas",
    charge: 0,
    description: "Fortalecimento de quadríceps e glúteos.",
    videoLink: "IZxyjW7MPJQ",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "stiff",
    name: "Stiff",
    muscleGroup: "pernas",
    charge: 0,
    description: "Trabalha posterior de coxa.",
    videoLink: "1uDiW5--rAE",
    done: false,
    series: 3,
    repetitions: 10,
    imgPath: ""
  },
  {
    id: "afundo",
    name: "Afundo",
    muscleGroup: "pernas",
    charge: 0,
    description: "Exercício unilateral.",
    videoLink: "QOVaHwm-Q6U",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },

  // ================= GLÚTEOS =================
  {
    id: "coice-gluteo",
    name: "Coice de Glúteo",
    muscleGroup: "gluteos",
    charge: 0,
    description: "Isolamento do glúteo.",
    videoLink: "5aRHy5ZPjwk",
    done: false,
    series: 3,
    repetitions: 15,
    imgPath: ""
  },
  {
    id: "elevacao-pelvica",
    name: "Elevação Pélvica",
    muscleGroup: "gluteos",
    charge: 0,
    description: "Fortalece glúteos e posterior.",
    videoLink: "LM8XHLYJoYs",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },

  // ================= OMBROS =================
  {
    id: "desenvolvimento-ombro",
    name: "Desenvolvimento de Ombro",
    muscleGroup: "ombros",
    charge: 0,
    description: "Exercício principal para ombros.",
    videoLink: "B-aVuyhvLHU",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "elevacao-lateral",
    name: "Elevação Lateral",
    muscleGroup: "ombros",
    charge: 0,
    description: "Trabalha deltoide lateral.",
    videoLink: "kDqklk1ZESo",
    done: false,
    series: 3,
    repetitions: 15,
    imgPath: ""
  },

  // ================= BÍCEPS =================
  {
    id: "rosca-direta",
    name: "Rosca Direta",
    muscleGroup: "biceps",
    charge: 0,
    description: "Exercício clássico para bíceps.",
    videoLink: "kwG2ipFRgfo",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },
  {
    id: "rosca-martelo",
    name: "Rosca Martelo",
    muscleGroup: "biceps",
    charge: 0,
    description: "Trabalha bíceps e antebraço.",
    videoLink: "zC3nLlEvin4",
    done: false,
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
    description: "Fortalecimento do tríceps.",
    videoLink: "vB5OHsJ3EME",
    done: false,
    series: 3,
    repetitions: 12,
    imgPath: ""
  },

  // ================= ABDÔMEN =================
  {
    id: "abdominal-tradicional",
    name: "Abdominal Tradicional",
    muscleGroup: "abdomen",
    charge: 0,
    description: "Fortalecimento do abdômen.",
    videoLink: "1fbU_MkV7NE",
    done: false,
    series: 3,
    repetitions: 15,
    imgPath: ""
  },
  {
    id: "prancha",
    name: "Prancha",
    muscleGroup: "abdomen",
    charge: 0,
    description: "Exercício isométrico para core.",
    videoLink: "pSHjTRCQxIw",
    done: false,
    series: 3,
    repetitions: 30,
    imgPath: ""
  },

  // ================= CARDIO =================
  {
    id: "corrida",
    name: "Corrida",
    muscleGroup: "cardio",
    charge: 0,
    description: "Exercício cardiovascular.",
    videoLink: "brFHyOtTwH4",
    done: false,
    series: 1,
    repetitions: 20,
    imgPath: ""
  },
  {
    id: "bicicleta",
    name: "Bicicleta",
    muscleGroup: "cardio",
    charge: 0,
    description: "Treino cardiovascular.",
    videoLink: "9FGilxCbdz8",
    done: false,
    series: 1,
    repetitions: 20,
    imgPath: ""
  },
  {
    id: "burpee",
    name: "Burpee",
    muscleGroup: "corpo_inteiro",
    charge: 0,
    description: "Exercício funcional completo.",
    videoLink: "TU8QYVW0gDU",
    done: false,
    series: 3,
    repetitions: 10,
    imgPath: ""
  }
];