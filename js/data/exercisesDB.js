/**
 * Banco de Dados de Exercícios do Treino Monstro
 * Contém os exercícios base divididos por grupo muscular.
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
        series: 4,
        repetitions: 10,
        imgPath: "public/supino-reto.jpg"
    },
    {
        id: "supino-inclinado",
        name: "Supino Inclinado com Barra",
        muscleGroup: "peito",
        charge: 0,
        description: "Foco na porção clavicular (superior) do peitoral maior.",
        series: 4,
        repetitions: 10,
        imgPath: "public/supino-inclinado.jpg"
    },
    {
        id: "supino-declinado",
        name: "Supino Declinado",
        muscleGroup: "peito",
        charge: 0,
        description: "Ênfase na porção inferior e costal do peitoral.",
        series: 3,
        repetitions: 12,
        imgPath: "public/supino-declinado.jpg"
    },
    {
        id: "supino-halteres",
        name: "Supino Reto com Halteres",
        muscleGroup: "peito",
        charge: 0,
        description: "Maior amplitude de movimento e equilíbrio simétrico entre os lados.",
        series: 4,
        repetitions: 10,
        imgPath: "public/supino-halteres.jpg"
    },
    {
        id: "supino-inclinado-halteres",
        name: "Supino Inclinado com Halteres",
        muscleGroup: "peito",
        charge: 0,
        description: "Excelente para desenvolvimento da parte superior do peito com rotação natural.",
        series: 4,
        repetitions: 10,
        imgPath: "public/supino-inclinado-halteres.jpg"
    },
    {
        id: "crucifixo-halteres",
        name: "Crucifixo com Halteres no Banco Reto",
        muscleGroup: "peito",
        charge: 0,
        description: "Excelente para alongamento profundo e isolamento dos feixes peitorais.",
        series: 3,
        repetitions: 12,
        imgPath: "public/crucifixo-halteres.jpg"
    },
    {
        id: "peck-deck",
        name: "Peck Deck / Voador",
        muscleGroup: "peito",
        charge: 0,
        description: "Máquina de isolamento mantendo tensão contínua no pico de contração.",
        series: 4,
        repetitions: 12,
        imgPath: "public/peck-deck.jpg"
    },
    {
        id: "crossover",
        name: "Crossover na Polia Média/Alta",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício em polia mantendo tensão constante do início ao fim.",
        series: 3,
        repetitions: 15,
        imgPath: "public/crossover.jpg"
    },
    {
        id: "paralelas-peito",
        name: "Mergulho nas Barras Paralelas (Foco Peitoral)",
        muscleGroup: "peito",
        charge: 0,
        description: "Corpo inclinado à frente para recrutar a parte inferior do peito e tríceps.",
        series: 3,
        repetitions: 10,
        imgPath: "public/paralelas-peito.jpg"
    },
    {
        id: "flexao-de-bracos",
        name: "Flexão de Braços (Push-Up)",
        muscleGroup: "peito",
        charge: 0,
        description: "Exercício calistênico clássico para peito, tríceps e estabilização de core.",
        series: 3,
        repetitions: 15,
        imgPath: "public/flexao-de-bracos.jpg"
    },
    {
        id: "pullover-halteres",
        name: "Pullover com Halter",
        muscleGroup: "peito",
        charge: 0,
        description: "Expande a caixa torácica e trabalha serrátil, peitoral e dorsal.",
        series: 3,
        repetitions: 12,
        imgPath: "public/pullover-halteres.jpg"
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
        series: 4,
        repetitions: 8,
        imgPath: "public/barra-fixa.jpg"
    },
    {
        id: "puxada-frontal",
        name: "Puxada Frontal no Pulley",
        muscleGroup: "costas",
        charge: 0,
        description: "Desenvolve a largura das costas (latíssimo do dorso) com controle de carga.",
        series: 4,
        repetitions: 12,
        imgPath: "public/puxada-frontal.jpg"
    },
    {
        id: "puxada-supinada",
        name: "Puxada no Pulley com Pegada Supinada",
        muscleGroup: "costas",
        charge: 0,
        description: "Ênfase na porção inferior do latíssimo e auxílio do bíceps.",
        series: 3,
        repetitions: 10,
        imgPath: "public/puxada-supinada.jpg"
    },
    {
        id: "remada-curvada",
        name: "Remada Curvada com Barra",
        muscleGroup: "costas",
        charge: 0,
        description: "Espessura para as costas, trapézio médio e estabilidade lombar.",
        series: 4,
        repetitions: 10,
        imgPath: "public/remada-curvada.jpg"
    },
    {
        id: "remada-baixa",
        name: "Remada Baixa no Triângulo",
        muscleGroup: "costas",
        charge: 0,
        description: "Excelente amplitude para preencher a espessura medial das costas.",
        series: 4,
        repetitions: 12,
        imgPath: "public/remada-baixa.jpg"
    },
    {
        id: "remada-serrote",
        name: "Remada Unilateral com Halter (Serrote)",
        muscleGroup: "costas",
        charge: 0,
        description: "Trabalho unilateral pesado para correção de assimetrias e grande dorsal.",
        series: 4,
        repetitions: 10,
        imgPath: "public/remada-serrote.jpg"
    },
    {
        id: "remada-cavalinho",
        name: "Remada Cavalinho (Barra T)",
        muscleGroup: "costas",
        charge: 0,
        description: "Carga pesada e contração densa nos romboides e eretores da espinha.",
        series: 4,
        repetitions: 10,
        imgPath: "public/remada-cavalinho.jpg"
    },
    {
        id: "pulldown-corda",
        name: "Pulldown com Corda no Pulley",
        muscleGroup: "costas",
        charge: 0,
        description: "Isolamento da dorsal sem flexão dos cotovelos.",
        series: 4,
        repetitions: 15,
        imgPath: "public/pulldown-corda.jpg"
    },
    {
        id: "hiperextensao-lombar",
        name: "Hiperextensão Lombar no Banco 45º",
        muscleGroup: "costas",
        charge: 0,
        description: "Fortalece os eretores da coluna, lombar e glúteos prevenindo lesões.",
        series: 3,
        repetitions: 15,
        imgPath: "public/hiperextensao-lombar.jpg"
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
        series: 4,
        repetitions: 10,
        imgPath: "public/desenvolvimento-ombro.jpg"
    },
    {
        id: "desenvolvimento-halteres",
        name: "Desenvolvimento com Halteres Sentado",
        muscleGroup: "ombros",
        charge: 0,
        description: "Controle individual de cada deltoide com apoio no banco a 75-80 graus.",
        series: 4,
        repetitions: 10,
        imgPath: "public/desenvolvimento-halteres.jpg"
    },
    {
        id: "elevacao-lateral",
        name: "Elevação Lateral com Halteres",
        muscleGroup: "ombros",
        charge: 0,
        description: "O principal movimento para alargar os ombros (formato V-shape).",
        series: 4,
        repetitions: 12,
        imgPath: "public/elevacao-lateral.jpg"
    },
    {
        id: "elevacao-lateral-polia",
        name: "Elevação Lateral na Polia Baixa",
        muscleGroup: "ombros",
        charge: 0,
        description: "Tensão constante desde o início do movimento até o topo.",
        series: 4,
        repetitions: 15,
        imgPath: "public/elevacao-lateral-polia.jpg"
    },
    {
        id: "elevacao-frontal",
        name: "Elevação Frontal com Halteres",
        muscleGroup: "ombros",
        charge: 0,
        description: "Isola a porção anterior do deltoide.",
        series: 3,
        repetitions: 12,
        imgPath: "public/elevacao-frontal.jpg"
    },
    {
        id: "crucifixo-inverso",
        name: "Crucifixo Inverso com Halteres / Peck Deck Invertido",
        muscleGroup: "ombros",
        charge: 0,
        description: "Postura e espessura do deltoide posterior.",
        series: 4,
        repetitions: 15,
        imgPath: "public/crucifixo-inverso.jpg"
    },
    {
        id: "face-pull",
        name: "Face Pull no Pulley Alto com Corda",
        muscleGroup: "ombros",
        charge: 0,
        description: "Deltoide posterior, manguito rotador e saúde articular do ombro.",
        series: 4,
        repetitions: 15,
        imgPath: "public/face-pull.jpg"
    },
    {
        id: "remada-alta",
        name: "Remada Alta na Polia ou Barra",
        muscleGroup: "ombros",
        charge: 0,
        description: "Ativação potente do trapézio superior e deltoides laterais.",
        series: 3,
        repetitions: 12,
        imgPath: "public/remada-alta.jpg"
    },
    {
        id: "encolhimento-trapezio",
        name: "Encolhimento de Ombros com Halteres ou Barra",
        muscleGroup: "ombros",
        charge: 0,
        description: "Hipertrofia e densidade máxima para o trapézio superior.",
        series: 4,
        repetitions: 15,
        imgPath: "public/encolhimento-trapezio.jpg"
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
        series: 3,
        repetitions: 12,
        imgPath: "public/rosca-direta.jpg"
    },
    {
        id: "rosca-martelo",
        name: "Rosca Martelo com Halteres",
        muscleGroup: "biceps",
        charge: 0,
        description: "Desenvolve o braquial, pico do bíceps e musculatura do antebraço.",
        series: 3,
        repetitions: 12,
        imgPath: "public/rosca-martelo.jpg"
    },
    {
        id: "rosca-scott",
        name: "Rosca Scott no Banco (Preacher Curl)",
        muscleGroup: "biceps",
        charge: 0,
        description: "Isolamento total sem roubo de tronco, focando na porção distal do bíceps.",
        series: 3,
        repetitions: 10,
        imgPath: "public/rosca-scott.jpg"
    },
    {
        id: "rosca-alternada",
        name: "Rosca Alternada com Halteres no Banco",
        muscleGroup: "biceps",
        charge: 0,
        description: "Permite supinação completa no topo para ativação máxima da cabeça curta.",
        series: 3,
        repetitions: 12,
        imgPath: "public/rosca-alternada.jpg"
    },
    {
        id: "rosca-inclinada",
        name: "Rosca Bíceps no Banco Inclinado 45º",
        muscleGroup: "biceps",
        charge: 0,
        description: "Alongamento brutal da cabeça longa do bíceps.",
        series: 3,
        repetitions: 10,
        imgPath: "public/rosca-inclinada.jpg"
    },
    {
        id: "rosca-concentrada",
        name: "Rosca Concentrada Unilateral",
        muscleGroup: "biceps",
        charge: 0,
        description: "Foco no pico de contração máxima e formato do bíceps.",
        series: 3,
        repetitions: 12,
        imgPath: "public/rosca-concentrada.jpg"
    },
    {
        id: "rosca-inversa",
        name: "Rosca Inversa com Barra para Antebraço",
        muscleGroup: "biceps",
        charge: 0,
        description: "Fortalece braquiorradial, extensores de punho e pegada de aço.",
        series: 3,
        repetitions: 15,
        imgPath: "public/rosca-inversa.jpg"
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
        series: 4,
        repetitions: 12,
        imgPath: "public/triceps-polia.jpg"
    },
    {
        id: "triceps-corda",
        name: "Tríceps Corda no Pulley Alto",
        muscleGroup: "triceps",
        charge: 0,
        description: "Abertura no final para esmagar a cabeça lateral do tríceps.",
        series: 4,
        repetitions: 12,
        imgPath: "public/triceps-corda.jpg"
    },
    {
        id: "triceps-testa",
        name: "Tríceps Testa com Barra W (Skullcrusher)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Construtor de massa pura com ênfase na cabeça longa do tríceps.",
        series: 3,
        repetitions: 10,
        imgPath: "public/triceps-testa.jpg"
    },
    {
        id: "triceps-frances",
        name: "Tríceps Francês com Halter",
        muscleGroup: "triceps",
        charge: 0,
        description: "Alongamento com os braços elevados acima da cabeça.",
        series: 3,
        repetitions: 12,
        imgPath: "public/triceps-frances.jpg"
    },
    {
        id: "triceps-banco",
        name: "Tríceps no Banco (Mergulho)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Movimento com peso corporal fácil de fazer em qualquer lugar.",
        series: 3,
        repetitions: 15,
        imgPath: "public/triceps-banco.jpg"
    },
    {
        id: "triceps-coice",
        name: "Tríceps Coice na Polia ou Halter (Kickback)",
        muscleGroup: "triceps",
        charge: 0,
        description: "Isolamento focado na contração final de extensão do cotovelo.",
        series: 3,
        repetitions: 12,
        imgPath: "public/triceps-coice.jpg"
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
        series: 4,
        repetitions: 10,
        imgPath: "public/agachamento-livre.jpg"
    },
    {
        id: "leg-press",
        name: "Leg Press 45º",
        muscleGroup: "pernas",
        charge: 0,
        description: "Construção de massa em quadríceps com segurança e suporte lombar.",
        series: 4,
        repetitions: 12,
        imgPath: "public/leg-press.jpg"
    },
    {
        id: "cadeira-extensora",
        name: "Cadeira Extensora",
        muscleGroup: "pernas",
        charge: 0,
        description: "Isolamento direto de quadríceps com pico de contração no topo.",
        series: 4,
        repetitions: 12,
        imgPath: "public/cadeira-extensora.jpg"
    },
    {
        id: "mesa-flexora",
        name: "Mesa Flexora Deitada",
        muscleGroup: "pernas",
        charge: 0,
        description: "Foco nos isquiotibiais (posterior de coxa) com contração isolada.",
        series: 4,
        repetitions: 12,
        imgPath: "public/mesa-flexora.jpg"
    },
    {
        id: "cadeira-flexora",
        name: "Cadeira Flexora Sentada",
        muscleGroup: "pernas",
        charge: 0,
        description: "Posterior de coxa com os quadris flexionados, aumentando o alongamento.",
        series: 4,
        repetitions: 12,
        imgPath: "public/cadeira-flexora.jpg"
    },
    {
        id: "stiff",
        name: "Stiff com Barra ou Halteres",
        muscleGroup: "pernas",
        charge: 0,
        description: "Alongamento e força extrema para posterior de coxa e glúteos.",
        series: 4,
        repetitions: 10,
        imgPath: "public/stiff.jpg"
    },
    {
        id: "afundo",
        name: "Afundo / Passada com Halteres",
        muscleGroup: "pernas",
        charge: 0,
        description: "Trabalho unilateral de alta demanda para quadríceps e estabilidade.",
        series: 3,
        repetitions: 12,
        imgPath: "public/afundo.jpg"
    },
    {
        id: "agachamento-bulgaro",
        name: "Agachamento Búlgaro",
        muscleGroup: "pernas",
        charge: 0,
        description: "Um dos exercícios mais intensos para quadríceps e glúteos com perna elevada.",
        series: 3,
        repetitions: 10,
        imgPath: "public/agachamento-bulgaro.jpg"
    },
    {
        id: "agachamento-hack",
        name: "Agachamento no Hack Machine",
        muscleGroup: "pernas",
        charge: 0,
        description: "Foco profundo no vasto lateral e reto femoral com apoio total nas costas.",
        series: 4,
        repetitions: 10,
        imgPath: "public/agachamento-hack.jpg"
    },
    {
        id: "agachamento-sumo",
        name: "Agachamento Sumô com Halter",
        muscleGroup: "pernas",
        charge: 0,
        description: "Pés afastados para recrutar adutores da coxa e glúteo máximo.",
        series: 3,
        repetitions: 12,
        imgPath: "public/agachamento-sumo.jpg"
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
        series: 4,
        repetitions: 12,
        imgPath: "public/elevacao-pelvica.jpg"
    },
    {
        id: "coice-gluteo",
        name: "Coice de Glúteo no Cabo",
        muscleGroup: "gluteos",
        charge: 0,
        description: "Isolamento da extensão de quadril mantendo tensão contínua no cabo.",
        series: 3,
        repetitions: 15,
        imgPath: "public/coice-gluteo.jpg"
    },
    {
        id: "cadeira-abdutora",
        name: "Cadeira Abdutora",
        muscleGroup: "gluteos",
        charge: 0,
        description: "Isola o glúteo médio e mínimo, essencial para estabilidade e contorno lateral.",
        series: 4,
        repetitions: 15,
        imgPath: "public/cadeira-abdutora.jpg"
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
        series: 4,
        repetitions: 15,
        imgPath: "public/panturrilha-em-pe.jpg"
    },
    {
        id: "panturrilha-sentado",
        name: "Panturrilha Sentado (Gêmeos / Banco)",
        muscleGroup: "panturrilhas",
        charge: 0,
        description: "Foco no músculo sóleo com joelhos flexionados.",
        series: 4,
        repetitions: 15,
        imgPath: "public/panturrilha-sentado.jpg"
    },
    {
        id: "panturrilha-leg-press",
        name: "Panturrilha no Leg Press",
        muscleGroup: "panturrilhas",
        charge: 0,
        description: "Permite trabalhar com boa carga mantendo o tronco seguro e apoiado.",
        series: 4,
        repetitions: 15,
        imgPath: "public/panturrilha-leg-press.jpg"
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
        series: 3,
        repetitions: 20,
        imgPath: "public/abdominal-tradicional.jpg"
    },
    {
        id: "abdominal-infra",
        name: "Abdominal Infra na Paralela ou Barra (Leg Raise)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Elevação de pernas com foco na porção inferior do abdômen.",
        series: 3,
        repetitions: 15,
        imgPath: "public/abdominal-infra.jpg"
    },
    {
        id: "abdominal-polia",
        name: "Abdominal na Polia com Corda (Cable Crunch)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Permite progressão real de carga hipertrófica para o abdômen.",
        series: 4,
        repetitions: 15,
        imgPath: "public/abdominal-polia.jpg"
    },
    {
        id: "prancha",
        name: "Prancha Isométrica",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Fortalecimento do transverso abdominal, core e estabilidade global.",
        series: 3,
        repetitions: 45, // segundos
        imgPath: "public/prancha.jpg"
    },
    {
        id: "prancha-lateral",
        name: "Prancha Lateral Isométrica",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Estabilização lateral, oblíquos e quadrado lombar.",
        series: 3,
        repetitions: 30, // segundos cada lado
        imgPath: "public/prancha-lateral.jpg"
    },
    {
        id: "roda-abdominal",
        name: "Roda Abdominal (Ab Wheel Rollout)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Um dos exercícios mais desafiadores e eficientes de anti-extensão do core.",
        series: 3,
        repetitions: 10,
        imgPath: "public/roda-abdominal.jpg"
    },
    {
        id: "abdominal-bicicleta",
        name: "Abdominal Bicicleta (Bicycle Crunch)",
        muscleGroup: "abdomen",
        charge: 0,
        description: "Rotação de tronco para recrutar oblíquos internos e externos.",
        series: 3,
        repetitions: 20,
        imgPath: "public/abdominal-bicicleta.jpg"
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
        series: 3,
        repetitions: 8,
        imgPath: "public/levantamento-terra.jpg"
    },
    {
        id: "burpee",
        name: "Burpee Funcional",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Exercício metabólico de alta intensidade para resistência e condicionamento.",
        series: 3,
        repetitions: 12,
        imgPath: "public/burpee.jpg"
    },
    {
        id: "mountain-climber",
        name: "Mountain Climber (Escalador)",
        muscleGroup: "corpo_inteiro",
        charge: 0,
        description: "Ritmo rápido acelerando o metabolismo e ativando ombros e core.",
        series: 3,
        repetitions: 30,
        imgPath: "public/mountain-climber.jpg"
    },
    {
        id: "corrida",
        name: "Corrida / Esteira",
        muscleGroup: "cardio",
        charge: 0,
        description: "Condicionamento aeróbico, resistência cardiovascular e queima calórica.",
        series: 1,
        repetitions: 20, // minutos
        imgPath: "public/corrida.jpg"
    },
    {
        id: "bicicleta",
        name: "Bicicleta Ergométrica",
        muscleGroup: "cardio",
        charge: 0,
        description: "Treino cardiovascular de baixo impacto nas articulações.",
        series: 1,
        repetitions: 20, // minutos
        imgPath: "public/bicicleta.jpg"
    },
    {
        id: "pular-corda",
        name: "Pular Corda (Jump Rope)",
        muscleGroup: "cardio",
        charge: 0,
        description: "Coordenação motora, agilidade de panturrilhas e capacidade aeróbica.",
        series: 3,
        repetitions: 60, // segundos
        imgPath: "public/pular-corda.jpg"
    }
];

// Compatibilidade com scripts globais se carregado via <script>
if (typeof window !== 'undefined') {
    window.exercisesDB = exercisesDB;
    window.MUSCLE_GROUPS = MUSCLE_GROUPS;
}
