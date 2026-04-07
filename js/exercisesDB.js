const exercisesDB = [
  // ================= PEITO =================
  {
    id: "supino-reto",
    name: "Supino Reto",
    muscleGroup: "peito",
    charge: 0,
    description: "Exercício clássico para desenvolvimento do peitoral.",
    videoLink: "https://www.youtube.com/watch?v=EZMYCLKuGow",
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
    videoLink: "https://www.youtube.com/watch?v=SrqOu55lrYU",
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
    videoLink: "https://www.youtube.com/watch?v=8iPEnn-ltC8",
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
    videoLink: "https://www.youtube.com/watch?v=eozdVDA78K0",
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
    videoLink: "https://www.youtube.com/watch?v=taI4XduLpTk",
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
    videoLink: "https://www.youtube.com/watch?v=IODxDxX7oi4",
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
    videoLink: "https://www.youtube.com/watch?v=eGo4IYlbE5g",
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
    videoLink: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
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
    videoLink: "https://www.youtube.com/watch?v=vT2GjY_Umpw",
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
    videoLink: "https://www.youtube.com/watch?v=op9kVnSso6Q",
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
    videoLink: "https://www.youtube.com/watch?v=aclHkVaku9U",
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
    videoLink: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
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
    videoLink: "https://www.youtube.com/watch?v=1uDiW5--rAE",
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
    videoLink: "https://www.youtube.com/watch?v=QOVaHwm-Q6U",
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
    videoLink: "https://www.youtube.com/watch?v=5aRHy5ZPjwk",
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
    videoLink: "https://www.youtube.com/watch?v=LM8XHLYJoYs",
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
    videoLink: "https://www.youtube.com/watch?v=B-aVuyhvLHU",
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
    videoLink: "https://www.youtube.com/watch?v=kDqklk1ZESo",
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
    videoLink: "https://www.youtube.com/watch?v=kwG2ipFRgfo",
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
    videoLink: "https://www.youtube.com/watch?v=zC3nLlEvin4",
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
    videoLink: "https://www.youtube.com/watch?v=vB5OHsJ3EME",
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
    videoLink: "https://www.youtube.com/watch?v=1fbU_MkV7NE",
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
    videoLink: "https://www.youtube.com/watch?v=pSHjTRCQxIw",
    done: false,
    series: 3,
    repetitions: 30, // segundos
    imgPath: ""
  },

  // ================= CARDIO =================
  {
    id: "corrida",
    name: "Corrida",
    muscleGroup: "cardio",
    charge: 0,
    description: "Exercício cardiovascular.",
    videoLink: "https://www.youtube.com/watch?v=brFHyOtTwH4",
    done: false,
    series: 1,
    repetitions: 20, // minutos
    imgPath: ""
  },
  {
    id: "bicicleta",
    name: "Bicicleta",
    muscleGroup: "cardio",
    charge: 0,
    description: "Treino cardiovascular.",
    videoLink: "https://www.youtube.com/watch?v=9FGilxCbdz8",
    done: false,
    series: 1,
    repetitions: 20, // minutos
    imgPath: ""
  },
  {
    id: "burpee",
    name: "Burpee",
    muscleGroup: "corpo_inteiro",
    charge: 0,
    description: "Exercício funcional completo.",
    videoLink: "https://www.youtube.com/watch?v=TU8QYVW0gDU",
    done: false,
    series: 3,
    repetitions: 10,
    imgPath: ""
  }
];