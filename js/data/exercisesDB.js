/**
 * Banco de Dados de Exercícios do Treino Monstro
 * Contém os exercícios base divididos por grupo muscular com IDs de vídeo do YouTube.
 */
export const MUSCLE_GROUPS = {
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
    corpo_inteiro: { id: 'corpo_inteiro', name: 'Corpo Inteiro', icon: '🔥' }
};

export const exercisesDB = [
    // =========================================================================
    // PEITO
    // =========================================================================
    {
        id: "supino-reto",
        name: "Supino Reto com Barra",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício clássico construtor de massa e força para o peitoral maior.",
        videoLink: "EZMYCLKuGow",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "supino-inclinado",
        name: "Supino Inclinado com Barra",
        muscleGroup: "peito",
        charge: 0,
        description: "Foco na porção clavicular (superior) do peitoral maior.",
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
        description: "Ênfase na porção inferior e costal do peitoral.",
        videoLink: "8iPEnn-ltC8",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "supino-halteres",
        name: "Supino Reto com Halteres",
        muscleGroup: "peito",
        charge: 0,
        description: "Maior amplitude de movimento e equilíbrio simétrico entre os lados.",
        videoLink: "VmB1G1K7v94",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "supino-inclinado-halteres",
        name: "Supino Inclinado com Halteres",
        muscleGroup: "peito",
        charge: 0,
        description: "Excelente para desenvolvimento da parte superior do peito com rotação natural.",
        videoLink: "0G2_XV7slIg",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "crucifixo-halteres",
        name: "Crucifixo com Halteres no Banco Reto",
        muscleGroup: "peito",
        charge: 0,
        description: "Excelente para alongamento profundo e isolamento dos feixes peitorais.",
        videoLink: "eozdVDA78K0",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "peck-deck",
        name: "Peck Deck / Voador",
        muscleGroup: "peito",
        charge: 0,
        description: "Máquina de isolamento mantendo tensão contínua no pico de contração.",
        videoLink: "6kALZikXxLs",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "crossover",
        name: "Crossover na Polia Média/Alta",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício em polia mantendo tensão constante do início ao fim.",
        videoLink: "taI4XduLpTk",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "paralelas-peito",
        name: "Mergulho nas Barras Paralelas (Foco Peitoral)",
        muscleGroup: "peito",
        charge: 0,
        description: "Corpo inclinado à frente para recrutar a parte inferior do peito e tríceps.",
        videoLink: "2z8JmcrW-As",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "flexao-de-bracos",
        name: "Flexão de Braços (Push-Up)",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício calistênico clássico para peito, tríceps e estabilização de core.",
        videoLink: "IODxDxX7oi4",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "pullover-halteres",
        name: "Pullover com Halter",
        muscleGroup: "peito",
        charge: 0,
        description: "Expande a caixa torácica e trabalha serrátil, peitoral e dorsal.",
        videoLink: "FK4rHfWKEac",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },

    // =========================================================================
    // COSTAS
    // =========================================================================
    {
        id: "barra-fixa",
        name: "Barra Fixa (Pull-Up)",
        muscleGroup: "costas",
        charge: 0,
        description: "O construtor supremo de largura para a musculatura dorsal.",
        videoLink: "eGo4IYlbE5g",
        series: 4,
        repetitions: 8,
        imgPath: ""
    },
    {
        id: "puxada-frontal",
        name: "Puxada Frontal no Pulley",
        muscleGroup: "costas",
        charge: 0,
        description: "Desenvolve a largura das costas (latíssimo do dorso) com controle de carga.",
        videoLink: "CAwf7n6Luuc",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "puxada-supinada",
        name: "Puxada no Pulley com Pegada Supinada",
        muscleGroup: "costas",
        charge: 0,
        description: "Ênfase na porção inferior do latíssimo e auxílio do bíceps.",
        videoLink: "G8l_8chR5BE",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "remada-curvada",
        name: "Remada Curvada com Barra",
        muscleGroup: "costas",
        charge: 0,
        description: "Espessura para as costas, trapézio médio e estabilidade lombar.",
        videoLink: "vT2GjY_Umpw",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "remada-baixa",
        name: "Remada Baixa no Triângulo",
        muscleGroup: "costas",
        charge: 0,
        description: "Excelente amplitude para preencher a espessura medial das costas.",
        videoLink: "GZbfZ033f74",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "remada-serrote",
        name: "Remada Unilateral com Halter (Serrote)",
        muscleGroup: "costas",
        charge: 0,
        description: "Trabalho unilateral pesado para correção de assimetrias e grande dorsal.",
        videoLink: "pYcpY20QaE8",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "remada-cavalinho",
        name: "Remada Cavalinho (Barra T)",
        muscleGroup: "costas",
        charge: 0,
        description: "Carga pesada e contração densa nos romboides e eretores da espinha.",
        videoLink: "j3Igk5nyZE4",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "pulldown-corda",
        name: "Pulldown com Corda no Pulley",
        muscleGroup: "costas",
        charge: 0,
        description: "Isolamento da dorsal sem flexão dos cotovelos.",
        videoLink: "H75im9fAUMc",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "hiperextensao-lombar",
        name: "Hiperextensão Lombar no Banco 45º",
        muscleGroup: "costas",
        charge: 0,
        description: "Fortalece os eretores da coluna, lombar e glúteos prevenindo lesões.",
        videoLink: "ph3pddpKzzw",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },

    // =========================================================================
    // OMBROS E TRAPÉZIO
    // =========================================================================
    {
        id: "desenvolvimento-ombro",
        name: "Desenvolvimento de Ombros com Barra",
        muscleGroup: "ombros",
        charge: 0,
        description: "Construção de força bruta e deltoides frontais/mediais.",
        videoLink: "B-aVuyhvLHU",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "desenvolvimento-halteres",
        name: "Desenvolvimento com Halteres Sentado",
        muscleGroup: "ombros",
        charge: 0,
        description: "Controle individual de cada deltoide com apoio no banco a 75-80 graus.",
        videoLink: "qEwKCR5JCog",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "elevacao-lateral",
        name: "Elevação Lateral com Halteres",
        muscleGroup: "ombros",
        charge: 0,
        description: "O principal movimento para alargar os ombros (formato V-shape).",
        videoLink: "kDqklk1ZESo",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "elevacao-lateral-polia",
        name: "Elevação Lateral na Polia Baixa",
        muscleGroup: "ombros",
        charge: 0,
        description: "Tensão constante desde o início do movimento até o topo.",
        videoLink: "PPrzBWZDOhA",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "elevacao-frontal",
        name: "Elevação Frontal com Halteres",
        muscleGroup: "ombros",
        charge: 0,
        description: "Isola a porção anterior do deltoide.",
        videoLink: "-t7fuZ0KhDA",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "crucifixo-inverso",
        name: "Crucifixo Inverso com Halteres / Peck Deck Invertido",
        muscleGroup: "ombros",
        charge: 0,
        description: "Postura e espessura do deltoide posterior.",
        videoLink: "H530fW3kWEY",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "face-pull",
        name: "Face Pull no Pulley Alto com Corda",
        muscleGroup: "ombros",
        charge: 0,
        description: "Deltoide posterior, manguito rotador e saúde articular do ombro.",
        videoLink: "rep-qVOkqgk",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "remada-alta",
        name: "Remada Alta na Polia ou Barra",
        muscleGroup: "ombros",
        charge: 0,
        description: "Ativação potente do trapézio superior e deltoides laterais.",
        videoLink: "amCU-ziHITM",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "encolhimento-trapezio",
        name: "Encolhimento de Ombros com Halteres ou Barra",
        muscleGroup: "ombros",
        charge: 0,
        description: "Hipertrofia e densidade máxima para o trapézio superior.",
        videoLink: "g6qbq491Z98",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },

    // =========================================================================
    // BÍCEPS E ANTEBRAÇO
    // =========================================================================
    {
        id: "rosca-direta",
        name: "Rosca Direta com Barra W",
        muscleGroup: "biceps",
        charge: 0,
        description: "Exercício clássico e essencial para pico e espessura do bíceps.",
        videoLink: "kwG2ipFRgfo",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "rosca-martelo",
        name: "Rosca Martelo com Halteres",
        muscleGroup: "biceps",
        charge: 0,
        description: "Desenvolve o braquial, pico do bíceps e musculatura do antebraço.",
        videoLink: "zC3nLlEvin4",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "rosca-scott",
        name: "Rosca Scott no Banco (Preacher Curl)",
        muscleGroup: "biceps",
        charge: 0,
        description: "Isolamento total sem roubo de tronco, focando na porção distal do bíceps.",
        videoLink: "fIWP-FRFNU0",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "rosca-alternada",
        name: "Rosca Alternada com Halteres no Banco",
        muscleGroup: "biceps",
        charge: 0,
        description: "Permite supinação completa no topo para ativação máxima da cabeça curta.",
        videoLink: "sAq_ocpRh_I",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "rosca-inclinada",
        name: "Rosca Bíceps no Banco Inclinado 45º",
        muscleGroup: "biceps",
        charge: 0,
        description: "Alongamento brutal da cabeça longa do bíceps.",
        videoLink: "soxrZlIl35U",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "rosca-concentrada",
        name: "Rosca Concentrada Unilateral",
        muscleGroup: "biceps",
        charge: 0,
        description: "Foco no pico de contração máxima e formato do bíceps.",
        videoLink: "0AUGkch3tzc",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "rosca-inversa",
        name: "Rosca Inversa com Barra para Antebraço",
        muscleGroup: "biceps",
        charge: 0,
        description: "Fortalece braquiorradial, extensores de punho e pegada de aço.",
        videoLink: "nRgxYX2Ve9w",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },

    // =========================================================================
    // TRÍCEPS
    // =========================================================================
    {
        id: "triceps-polia",
        name: "Tríceps na Polia com Barra Reta",
        muscleGroup: "triceps",
        charge: 0,
        description: "Isolamento contínuo para as três cabeças do tríceps.",
        videoLink: "vB5OHsJ3EME",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "triceps-corda",
        name: "Tríceps Corda no Pulley Alto",
        muscleGroup: "triceps",
        charge: 0,
        description: "Abertura no final para esmagar a cabeça lateral do tríceps.",
        videoLink: "-xa-6cQaZKY",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "triceps-testa",
        name: "Tríceps Testa com Barra W (Skullcrusher)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Construtor de massa pura com ênfase na cabeça longa do tríceps.",
        videoLink: "d_KZxkY_0aw",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "triceps-frances",
        name: "Tríceps Francês com Halter",
        muscleGroup: "triceps",
        charge: 0,
        description: "Alongamento com os braços elevados acima da cabeça.",
        videoLink: "_gsUck-7M74",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "triceps-banco",
        name: "Tríceps no Banco (Mergulho)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Movimento com peso corporal fácil de fazer em qualquer lugar.",
        videoLink: "0326dy_-CzM",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "triceps-coice",
        name: "Tríceps Coice na Polia ou Halter (Kickback)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Isolamento focado na contração final de extensão do cotovelo.",
        videoLink: "6SS6K3lAwZ8",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },

    // =========================================================================
    // PERNAS & COXAS
    // =========================================================================
    {
        id: "agachamento-livre",
        name: "Agachamento Livre com Barra",
        muscleGroup: "pernas",
        charge: 0,
        description: "O rei dos exercícios: quadríceps, glúteos e estabilização de core.",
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
        description: "Construção de massa em quadríceps com segurança e suporte lombar.",
        videoLink: "IZxyjW7MPJQ",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "cadeira-extensora",
        name: "Cadeira Extensora",
        muscleGroup: "pernas",
        charge: 0,
        description: "Isolamento direto de quadríceps com pico de contração no topo.",
        videoLink: "YyvSfV185fU",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "mesa-flexora",
        name: "Mesa Flexora Deitada",
        muscleGroup: "pernas",
        charge: 0,
        description: "Foco nos isquiotibiais (posterior de coxa) com contração isolada.",
        videoLink: "1Tq3QdYUuHs",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "cadeira-flexora",
        name: "Cadeira Flexora Sentada",
        muscleGroup: "pernas",
        charge: 0,
        description: "Posterior de coxa com os quadris flexionados, aumentando o alongamento.",
        videoLink: "ELOCsoDSmrg",
        series: 4,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "stiff",
        name: "Stiff com Barra ou Halteres",
        muscleGroup: "pernas",
        charge: 0,
        description: "Alongamento e força extrema para posterior de coxa e glúteos.",
        videoLink: "1uDiW5--rAE",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "afundo",
        name: "Afundo / Passada com Halteres",
        muscleGroup: "pernas",
        charge: 0,
        description: "Trabalho unilateral de alta demanda para quadríceps e estabilidade.",
        videoLink: "QOVaHwm-Q6U",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "agachamento-bulgaro",
        name: "Agachamento Búlgaro",
        muscleGroup: "pernas",
        charge: 0,
        description: "Um dos exercícios mais intensos para quadríceps e glúteos com perna elevada.",
        videoLink: "2C-uNgKwPLE",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "agachamento-hack",
        name: "Agachamento no Hack Machine",
        muscleGroup: "pernas",
        charge: 0,
        description: "Foco profundo no vasto lateral e reto femoral com apoio total nas costas.",
        videoLink: "0tn5K9NlCfo",
        series: 4,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "agachamento-sumo",
        name: "Agachamento Sumô com Halter",
        muscleGroup: "pernas",
        charge: 0,
        description: "Pés afastados para recrutar adutores da coxa e glúteo máximo.",
        videoLink: "9ZuDKq655LQ",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },

    // =========================================================================
    // GLÚTEOS
    // =========================================================================
    {
        id: "elevacao-pelvica",
        name: "Elevação Pélvica com Barra (Hip Thrust)",
        muscleGroup: "gluteos",
        charge: 0,
        description: "O exercício de maior ativação eletromiográfica para glúteo máximo.",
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
        description: "Isolamento da extensão de quadril mantendo tensão contínua no cabo.",
        videoLink: "5aRHy5ZPjwk",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "cadeira-abdutora",
        name: "Cadeira Abdutora",
        muscleGroup: "gluteos",
        charge: 0,
        description: "Isola o glúteo médio e mínimo, essencial para estabilidade e contorno lateral.",
        videoLink: "WvSMvV5i27I",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },

    // =========================================================================
    // PANTURRILHAS
    // =========================================================================
    {
        id: "panturrilha-em-pe",
        name: "Panturrilha em Pé na Máquina / Degrau",
        muscleGroup: "panturrilhas",
        charge: 0,
        description: "Foco no gastrocnêmio com joelhos estendidos e amplitude completa.",
        videoLink: "-M4-G8p8fmc",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "panturrilha-sentado",
        name: "Panturrilha Sentado (Gêmeos / Banco)",
        muscleGroup: "panturrilhas",
        charge: 0,
        description: "Foco no músculo sóleo com joelhos flexionados.",
        videoLink: "JbyjNymZOt0",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "panturrilha-leg-press",
        name: "Panturrilha no Leg Press",
        muscleGroup: "panturrilhas",
        charge: 0,
        description: "Permite trabalhar com boa carga mantendo o tronco seguro e apoiado.",
        videoLink: "KxEYX_cuerM",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },

    // =========================================================================
    // ABDÔMEN & CORE
    // =========================================================================
    {
        id: "abdominal-tradicional",
        name: "Abdominal Tradicional (Crunch)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Flexão da coluna torácica com foco na porção superior do reto abdominal.",
        videoLink: "1fbU_MkV7NE",
        series: 3,
        repetitions: 20,
        imgPath: ""
    },
    {
        id: "abdominal-infra",
        name: "Abdominal Infra na Paralela ou Barra (Leg Raise)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Elevação de pernas com foco na porção inferior do abdômen.",
        videoLink: "l4kQd9eWcl8",
        series: 3,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "abdominal-polia",
        name: "Abdominal na Polia com Corda (Cable Crunch)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Permite progressão real de carga hipertrófica para o abdômen.",
        videoLink: "2fOCObCcd8c",
        series: 4,
        repetitions: 15,
        imgPath: ""
    },
    {
        id: "prancha",
        name: "Prancha Isométrica",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Fortalecimento do transverso abdominal, core e estabilidade global.",
        videoLink: "pSHjTRCQxIw",
        series: 3,
        repetitions: 45, // segundos
        imgPath: ""
    },
    {
        id: "prancha-lateral",
        name: "Prancha Lateral Isométrica",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Estabilização lateral, oblíquos e quadrado lombar.",
        videoLink: "K2VljzCC16g",
        series: 3,
        repetitions: 30, // segundos cada lado
        imgPath: ""
    },
    {
        id: "roda-abdominal",
        name: "Roda Abdominal (Ab Wheel Rollout)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Um dos exercícios mais desafiadores e eficientes de anti-extensão do core.",
        videoLink: "rqiTPdK1cWg",
        series: 3,
        repetitions: 10,
        imgPath: ""
    },
    {
        id: "abdominal-bicicleta",
        name: "Abdominal Bicicleta (Bicycle Crunch)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Rotação de tronco para recrutar oblíquos internos e externos.",
        videoLink: "9FGilxCbdz8",
        series: 3,
        repetitions: 20,
        imgPath: ""
    },

    // =========================================================================
    // CARDIO, FUNCIONAL & CORPO INTEIRO
    // =========================================================================
    {
        id: "levantamento-terra",
        name: "Levantamento Terra (Deadlift)",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Exercício composto de força máxima para posterior, glúteos e costas.",
        videoLink: "op9kVnSso6Q",
        series: 3,
        repetitions: 8,
        imgPath: ""
    },
    {
        id: "burpee",
        name: "Burpee Funcional",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Exercício metabólico de alta intensidade para resistência e condicionamento.",
        videoLink: "TU8QYVW0gDU",
        series: 3,
        repetitions: 12,
        imgPath: ""
    },
    {
        id: "mountain-climber",
        name: "Mountain Climber (Escalador)",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Ritmo rápido acelerando o metabolismo e ativando ombros e core.",
        videoLink: "nmwgirgXLYM",
        series: 3,
        repetitions: 30,
        imgPath: ""
    },
    {
        id: "corrida",
        name: "Corrida / Esteira",
        muscleGroup: "cardio",
        charge: 0,
        description: "Condicionamento aeróbico, resistência cardiovascular e queima calórica.",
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
        id: "pular-corda",
        name: "Pular Corda (Jump Rope)",
        muscleGroup: "cardio",
        charge: 0,
        description: "Coordenação motora, agilidade de panturrilhas e capacidade aeróbica.",
        videoLink: "u3zgHI8QnqE",
        series: 3,
        repetitions: 60, // segundos
        imgPath: ""
    }
];

// Compatibilidade com scripts globais se carregado via <script>
if (typeof window !== 'undefined') {
    window.exercisesDB = exercisesDB;
    window.MUSCLE_GROUPS = MUSCLE_GROUPS;
}
