/**
 * Componente de Animação Ilustrada para Exercícios
 * Gera ilustrações vetoriais articuladas com destaque muscular e equipamentos detalhados.
 */
/**
 * Mapeamento de IDs do catálogo (exercisesDB) para arquivos de imagem em public/
 * Exercícios sem imagem mapeada utilizam automaticamente as animações SVG articuladas.
 */
const IMAGE_MAP = {
    'barra-fixa': 'barra-fixa.jpg',
    'crossover': 'cross-over.jpg',
    'cross-over': 'cross-over.jpg',
    'crucifixo-halteres': 'crucifixo-halter.jpg',
    'crucifixo-halter': 'crucifixo-halter.jpg',
    'crucifixo-inverso': 'crucifixo-inverso.jpg',
    'desenvolvimento-halteres': 'desenvolvimento-halteres.jpg',
    'desenvolvimento-ombro': 'desenvolvimento-ombro.jpg',
    'elevacao-frontal': 'elevacao-frontal.jpg',
    'elevacao-lateral-polia': 'elevacao-lateral-polia.jpg',
    'elevacao-lateral': 'elevacao-lateral.jpg',
    'encolhimento-trapezio': 'encolhimento-trapezio.jpg',
    'face-pull': 'face-pull.jpg',
    'flexao-de-bracos': 'flexao-bracos.jpg',
    'flexao-bracos': 'flexao-bracos.jpg',
    'hiperextensao-lombar': 'hiperextensao-lombar.jpg',
    'paralelas-peito': 'paralelas-peito.jpg',
    'peck-deck': 'peck-deck.jpg',
    'pullover-halteres': 'pull-over-halter.jpg',
    'pull-over-halter': 'pull-over-halter.jpg',
    'pulldown-corda': 'pulldown-corda.jpg',
    'puxada-frontal': 'puxada-frontal.jpg',
    'puxada-supinada': 'puxada-supinada.jpg',
    'remada-alta': 'remada-alta.jpg',
    'remada-baixa': 'remada-baixa.jpg',
    'remada-cavalinho': 'remada-cavalinho.jpg',
    'remada-curvada': 'remada-curvada.jpg',
    'remada-serrote': 'remada-serrote.jpg',
    'agachamento-livre': 'agachamento-livre.jpg',
    'leg-press': 'leg-press.jpg',
    'cadeira-extensora': 'cadeira-extensora.jpg',
    'rosca-alternada': 'rosca-alternada.jpg',
    'rosca-concentrada': 'rosca-concentrada.jpg',
    'rosca-direta': 'rosca-direta.jpg',
    'rosca-inclinada': 'rosca-inclinada.jpg',
    'rosca-inversa': 'rosca-inversa.jpg',
    'rosca-martelo': 'rosca-martelo.jpg',
    'rosca-scott': 'rosca-scott.jpg',
    'supino-halteres': 'supino-halter.jpg',
    'supino-halter': 'supino-halter.jpg',
    'supino-inclinado-halteres': 'supino-inclinado-halter.jpg',
    'supino-inclinado-halter': 'supino-inclinado-halter.jpg',
    'supino-inclinado': 'supino-inclinado.jpg',
    'supino-reto': 'supino-reto.jpg',
    'triceps-polia': 'triceps-polia.jpg',
    'triceps-corda': 'triceps-corda.jpg',
    'triceps-testa': 'triceps-testa.jpg',
    'triceps-frances': 'triceps-frances.jpg',
    'triceps-banco': 'triceps-banco.jpg',
    'triceps-coice': 'triceps-coice.jpg'
};

export class ExerciseAnimation {
    static getImagePath(exercise) {
        const configuredPath = (exercise?.imgPath || '').trim();
        if (configuredPath) {
            return configuredPath;
        }

        const id = (exercise?.id || '').toLowerCase().replace(/_/g, '-');
        if (IMAGE_MAP[id]) {
            return `public/${IMAGE_MAP[id]}`;
        }
        return null;
    }
    static getPattern(exercise) {
        const text = `${exercise?.id || ''} ${exercise?.name || ''}`.toLowerCase();
        const group = (exercise?.muscleGroup || '').toLowerCase();

        if (/flexao|push.?up|supino|bench|crucifixo|fly|peck|crossover|mergulho|dips/.test(text)) {
            if (/flexao|push.?up/.test(text)) return 'pushup';
            if (/crucifixo|fly|peck|crossover/.test(text)) return 'fly';
            return 'bench';
        }
        if (/agachamento|squat|leg.?press|afundo|passada|bulgaro|hack/.test(text)) return 'squat';
        if (/terra|deadlift|stiff|bom.?dia|elevacao.?pelvica|hip.?thrust/.test(text)) return 'hinge';
        if (/extensora|flexora|panturrilha|calf|adutora|abdutora/.test(text)) return 'leg_isolation';
        if (/puxada|pulldown|barra.?fixa|pull.?up|chin.?up/.test(text)) return 'pulldown';
        if (/remada|row|serrote|encolhimento|shrug/.test(text)) return 'row';
        if (/desenvolvimento|press|arnold|militar/.test(text)) return 'overhead_press';
        if (/elevacao.?lateral|elevacao.?frontal|crucifixo.?inverso|face.?pull/.test(text)) return 'lateral_raise';
        if (/rosca|curl|biceps/.test(text)) return 'curl';
        if (/triceps|testa|frances|coice|pulley/.test(text)) return 'triceps';
        if (/prancha|plank/.test(text)) return 'plank';
        if (/abdominal|crunch|infra|obliquo|elevacao.?pernas|roda/.test(text)) return 'crunch';
        if (/corrida|esteira|bicicleta|bike|polichinelo|burpee|pular.?corda|cardio/.test(text)) return 'cardio';

        if (group.includes('peito')) return 'bench';
        if (group.includes('costa')) return 'row';
        if (group.includes('perna') || group.includes('gluteo')) return 'squat';
        if (group.includes('ombro')) return 'overhead_press';
        if (group.includes('biceps') || group.includes('braco')) return 'curl';
        if (group.includes('triceps')) return 'triceps';
        if (group.includes('abdom') || group.includes('core')) return 'crunch';
        if (group.includes('cardio')) return 'cardio';

        return 'default';
    }

    static render(exercise) {
        const imagePath = this.getImagePath(exercise);
        const groupLabel = exercise?.muscleGroup ? exercise.muscleGroup.toUpperCase() : 'EXERCÍCIO';

        if (imagePath) {
            return `
                <div class="relative w-full h-full bg-[#0a0a0f] flex items-center justify-center overflow-hidden select-none">
                    <img src="${imagePath}" alt="${exercise?.name || 'Exercício'}" class="w-full h-full object-contain" loading="lazy">
                    <div class="absolute bottom-3 left-3 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-black/75 border border-monstro-purple/40 backdrop-blur-sm shadow-lg">
                        <span class="w-2 h-2 rounded-full bg-monstro-green"></span>
                        <span class="text-[10px] font-bold tracking-widest text-gray-200 uppercase">${groupLabel}</span>
                    </div>
                </div>
            `;
        }

        const pattern = this.getPattern(exercise);

        return `
            <div class="relative w-full h-full bg-gradient-to-b from-[#13131d] to-[#0a0a0f] flex items-center justify-center overflow-hidden select-none">
                <!-- Piso e ambiente de academia -->
                <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-monstro-purple/10 to-transparent pointer-events-none"></div>
                <div class="absolute inset-0 opacity-10" style="background-image: linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px); background-size: 28px 28px;"></div>

                <!-- Halo de destaque -->
                <div class="absolute w-52 h-52 rounded-full bg-monstro-purple/15 blur-3xl pointer-events-none"></div>

                <!-- Ilustração SVG -->
                <div class="relative z-10 w-full h-full flex items-center justify-center p-3">
                    ${this.getSvgForPattern(pattern)}
                </div>

                <!-- Badge do grupo muscular -->
                <div class="absolute bottom-3 left-3 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-monstro-purple/40 backdrop-blur-sm shadow-lg">
                    <span class="w-2 h-2 rounded-full bg-monstro-green animate-pulse"></span>
                    <span class="text-[10px] font-bold tracking-widest text-gray-200 uppercase">${groupLabel}</span>
                </div>

                <!-- Indicador de ritmo -->
                <div class="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-medium text-gray-400">
                    Execução guiada
                </div>
            </div>
        `;
    }

    static getSvgForPattern(pattern) {
        const defs = `
            <defs>
                <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#f3d2b3"/>
                    <stop offset="100%" stop-color="#d9a87e"/>
                </linearGradient>
                <linearGradient id="shirtGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#8b5cf6"/>
                    <stop offset="100%" stop-color="#5b21b6"/>
                </linearGradient>
                <linearGradient id="shortsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#374151"/>
                    <stop offset="100%" stop-color="#1f2937"/>
                </linearGradient>
                <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#e5e7eb"/>
                    <stop offset="50%" stop-color="#9ca3af"/>
                    <stop offset="100%" stop-color="#4b5563"/>
                </linearGradient>
                <filter id="muscleGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>
            <style>
                @keyframes m-bench-bar {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-30px); }
                }
                @keyframes m-squat-body {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(24px); }
                }
                @keyframes m-hinge-torso {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(42deg); }
                }
                @keyframes m-pulldown-bar {
                    0%, 100% { transform: translateY(-22px); }
                    50% { transform: translateY(14px); }
                }
                @keyframes m-row-arm {
                    0%, 100% { transform: translate(0px, 0px); }
                    50% { transform: translate(-8px, -18px); }
                }
                @keyframes m-press-bar {
                    0%, 100% { transform: translateY(18px); }
                    50% { transform: translateY(-22px); }
                }
                @keyframes m-lat-l {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(72deg); }
                }
                @keyframes m-lat-r {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(-72deg); }
                }
                @keyframes m-curl-arm {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(-108deg); }
                }
                @keyframes m-triceps-arm {
                    0%, 100% { transform: rotate(-92deg); }
                    50% { transform: rotate(0deg); }
                }
                @keyframes m-pushup-body {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(16px); }
                }
                @keyframes m-crunch-torso {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(-34deg); }
                }
                @keyframes m-cardio-bounce {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-10px) scale(1.03); }
                }
                @keyframes m-pulse {
                    0%, 100% { opacity: 0.45; }
                    50% { opacity: 1; }
                }
                .anim-bench { animation: m-bench-bar 2.4s ease-in-out infinite; }
                .anim-squat { animation: m-squat-body 2.6s ease-in-out infinite; }
                .anim-hinge { transform-origin: 118px 104px; animation: m-hinge-torso 2.6s ease-in-out infinite; }
                .anim-pulldown { animation: m-pulldown-bar 2.4s ease-in-out infinite; }
                .anim-row { animation: m-row-arm 2.2s ease-in-out infinite; }
                .anim-press { animation: m-press-bar 2.4s ease-in-out infinite; }
                .anim-lat-l { transform-origin: 98px 66px; animation: m-lat-l 2.4s ease-in-out infinite; }
                .anim-lat-r { transform-origin: 142px 66px; animation: m-lat-r 2.4s ease-in-out infinite; }
                .anim-curl { transform-origin: 120px 84px; animation: m-curl-arm 2.2s ease-in-out infinite; }
                .anim-triceps { transform-origin: 120px 68px; animation: m-triceps-arm 2.2s ease-in-out infinite; }
                .anim-pushup { animation: m-pushup-body 2.2s ease-in-out infinite; }
                .anim-crunch { transform-origin: 132px 122px; animation: m-crunch-torso 2.2s ease-in-out infinite; }
                .anim-cardio { animation: m-cardio-bounce 1s ease-in-out infinite; }
                .muscle-active { animation: m-pulse 2.4s ease-in-out infinite; filter: url(#muscleGlow); }
            </style>
        `;

        const svgs = {
            bench: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <!-- Banco de supino -->
                    <rect x="44" y="114" width="132" height="10" rx="4" fill="#1f2937" stroke="#4b5563" stroke-width="1.5"/>
                    <rect x="62" y="124" width="8" height="22" rx="2" fill="#374151"/>
                    <rect x="148" y="124" width="8" height="22" rx="2" fill="#374151"/>
                    <line x1="36" y1="146" x2="204" y2="146" stroke="#374151" stroke-width="2" stroke-linecap="round"/>

                    <!-- Atleta deitado -->
                    <circle cx="58" cy="100" r="11" fill="url(#skinGrad)"/>
                    <path d="M50 93 Q58 86 67 93" fill="#1f2937"/>
                    <!-- Tronco -->
                    <rect x="70" y="96" width="58" height="18" rx="8" fill="url(#shirtGrad)"/>
                    <!-- Destaque peitoral -->
                    <ellipse cx="96" cy="101" rx="12" ry="5" fill="#10b981" class="muscle-active"/>
                    <!-- Pernas -->
                    <path d="M126 104 L162 106 L170 142" fill="none" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
                    <ellipse cx="172" cy="143" rx="7" ry="4" fill="#10b981"/>

                    <!-- Barra e braços animados -->
                    <g class="anim-bench">
                        <line x1="96" y1="100" x2="96" y2="68" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="52" y="65" width="88" height="5" rx="2.5" fill="url(#metalGrad)"/>
                        <rect x="44" y="52" width="10" height="30" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                        <rect x="138" y="52" width="10" height="30" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                    </g>
                </svg>
            `,
            pushup: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="26" y1="136" x2="214" y2="136" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <g class="anim-pushup">
                        <!-- Cabeça -->
                        <circle cx="172" cy="78" r="11" fill="url(#skinGrad)"/>
                        <path d="M164 71 Q172 64 181 71" fill="#1f2937"/>
                        <!-- Tronco -->
                        <line x1="102" y1="98" x2="160" y2="84" stroke="url(#shirtGrad)" stroke-width="18" stroke-linecap="round"/>
                        <!-- Destaque peito/ombro -->
                        <circle cx="146" cy="88" r="7" fill="#10b981" class="muscle-active"/>
                        <!-- Pernas -->
                        <line x1="46" y1="114" x2="102" y2="98" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                        <!-- Braço -->
                        <line x1="150" y1="88" x2="154" y2="118" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                    </g>
                </svg>
            `,
            fly: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="146" x2="200" y2="146" stroke="#374151" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="120" cy="36" r="11" fill="url(#skinGrad)"/>
                    <path d="M111 29 Q120 22 129 29" fill="#1f2937"/>
                    <rect x="104" y="49" width="32" height="46" rx="10" fill="url(#shirtGrad)"/>
                    <ellipse cx="120" cy="64" rx="12" ry="6" fill="#10b981" class="muscle-active"/>
                    <line x1="112" y1="95" x2="106" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="128" y1="95" x2="134" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <g class="anim-lat-l">
                        <line x1="98" y1="66" x2="58" y2="66" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="48" y="58" width="10" height="16" rx="3" fill="#10b981"/>
                    </g>
                    <g class="anim-lat-r">
                        <line x1="142" y1="66" x2="182" y2="66" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="182" y="58" width="10" height="16" rx="3" fill="#10b981"/>
                    </g>
                </svg>
            `,
            squat: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="144" x2="200" y2="144" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <g class="anim-squat">
                        <circle cx="120" cy="30" r="11" fill="url(#skinGrad)"/>
                        <path d="M111 23 Q120 16 129 23" fill="#1f2937"/>
                        <!-- Barra nas costas -->
                        <rect x="74" y="44" width="92" height="5" rx="2.5" fill="url(#metalGrad)"/>
                        <rect x="66" y="33" width="9" height="26" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                        <rect x="165" y="33" width="9" height="26" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                        <!-- Tronco -->
                        <rect x="106" y="43" width="28" height="44" rx="9" fill="url(#shirtGrad)"/>
                        <!-- Pernas com destaque quadríceps -->
                        <line x1="112" y1="86" x2="96" y2="116" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                        <line x1="128" y1="86" x2="144" y2="116" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                        <circle cx="104" cy="100" r="5" fill="#10b981" class="muscle-active"/>
                        <circle cx="136" cy="100" r="5" fill="#10b981" class="muscle-active"/>
                    </g>
                </svg>
            `,
            hinge: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="144" x2="200" y2="144" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <!-- Pernas -->
                    <line x1="114" y1="104" x2="108" y2="142" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                    <line x1="124" y1="104" x2="132" y2="142" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                    <ellipse cx="118" cy="102" rx="10" ry="7" fill="#10b981" class="muscle-active"/>
                    <!-- Tronco articulado -->
                    <g class="anim-hinge">
                        <rect x="106" y="54" width="24" height="50" rx="9" fill="url(#shirtGrad)"/>
                        <circle cx="118" cy="40" r="11" fill="url(#skinGrad)"/>
                        <line x1="120" y1="64" x2="134" y2="102" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <circle cx="134" cy="106" r="10" fill="#8b5cf6" stroke="#10b981" stroke-width="2"/>
                    </g>
                </svg>
            `,
            leg_isolation: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <rect x="76" y="96" width="76" height="12" rx="4" fill="#1f2937" stroke="#4b5563" stroke-width="1.5"/>
                    <rect x="86" y="50" width="12" height="50" rx="4" fill="#1f2937" stroke="#4b5563" stroke-width="1.5"/>
                    <circle cx="112" cy="42" r="11" fill="url(#skinGrad)"/>
                    <rect x="100" y="55" width="24" height="40" rx="8" fill="url(#shirtGrad)"/>
                    <g class="anim-triceps" style="transform-origin: 136px 96px;">
                        <line x1="136" y1="96" x2="136" y2="134" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                        <circle cx="136" cy="116" r="6" fill="#10b981" class="muscle-active"/>
                    </g>
                </svg>
            `,
            pulldown: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="120" y1="10" x2="120" y2="46" stroke="#6b7280" stroke-width="2.5" stroke-dasharray="4 3"/>
                    <rect x="96" y="122" width="48" height="10" rx="4" fill="#1f2937" stroke="#4b5563" stroke-width="1.5"/>
                    <circle cx="120" cy="64" r="11" fill="url(#skinGrad)"/>
                    <rect x="104" y="77" width="32" height="45" rx="10" fill="url(#shirtGrad)"/>
                    <ellipse cx="120" cy="94" rx="12" ry="8" fill="#10b981" class="muscle-active"/>
                    <g class="anim-pulldown">
                        <path d="M68 48 Q120 40 172 48" fill="none" stroke="url(#metalGrad)" stroke-width="5" stroke-linecap="round"/>
                        <circle cx="68" cy="48" r="5" fill="#8b5cf6"/>
                        <circle cx="172" cy="48" r="5" fill="#8b5cf6"/>
                    </g>
                </svg>
            `,
            row: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="142" x2="200" y2="142" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <line x1="88" y1="98" x2="80" y2="140" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                    <line x1="98" y1="98" x2="108" y2="140" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                    <line x1="90" y1="96" x2="142" y2="62" stroke="url(#shirtGrad)" stroke-width="20" stroke-linecap="round"/>
                    <circle cx="154" cy="52" r="11" fill="url(#skinGrad)"/>
                    <ellipse cx="118" cy="78" rx="10" ry="6" fill="#10b981" class="muscle-active"/>
                    <g class="anim-row">
                        <line x1="134" y1="68" x2="134" y2="108" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="118" y="106" width="32" height="10" rx="4" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                    </g>
                </svg>
            `,
            overhead_press: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="146" x2="200" y2="146" stroke="#374151" stroke-width="2" stroke-linecap="round"/>
                    <circle cx="120" cy="60" r="11" fill="url(#skinGrad)"/>
                    <rect x="104" y="73" width="32" height="44" rx="10" fill="url(#shirtGrad)"/>
                    <circle cx="102" cy="78" r="6" fill="#10b981" class="muscle-active"/>
                    <circle cx="138" cy="78" r="6" fill="#10b981" class="muscle-active"/>
                    <line x1="112" y1="117" x2="106" y2="144" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="128" y1="117" x2="134" y2="144" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <g class="anim-press">
                        <rect x="74" y="44" width="92" height="5" rx="2.5" fill="url(#metalGrad)"/>
                        <rect x="66" y="34" width="9" height="24" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                        <rect x="165" y="34" width="9" height="24" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                    </g>
                </svg>
            `,
            lateral_raise: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <circle cx="120" cy="38" r="11" fill="url(#skinGrad)"/>
                    <rect x="104" y="51" width="32" height="46" rx="10" fill="url(#shirtGrad)"/>
                    <circle cx="102" cy="58" r="6" fill="#10b981" class="muscle-active"/>
                    <circle cx="138" cy="58" r="6" fill="#10b981" class="muscle-active"/>
                    <line x1="112" y1="97" x2="106" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="128" y1="97" x2="134" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <g class="anim-lat-l">
                        <line x1="98" y1="66" x2="98" y2="106" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="91" y="106" width="14" height="8" rx="3" fill="#10b981"/>
                    </g>
                    <g class="anim-lat-r">
                        <line x1="142" y1="66" x2="142" y2="106" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="135" y="106" width="14" height="8" rx="3" fill="#10b981"/>
                    </g>
                </svg>
            `,
            curl: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <circle cx="120" cy="34" r="11" fill="url(#skinGrad)"/>
                    <rect x="106" y="47" width="28" height="48" rx="10" fill="url(#shirtGrad)"/>
                    <line x1="114" y1="95" x2="110" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="126" y1="95" x2="130" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <!-- Braço superior -->
                    <line x1="120" y1="56" x2="120" y2="84" stroke="url(#skinGrad)" stroke-width="9" stroke-linecap="round"/>
                    <circle cx="120" cy="70" r="6" fill="#10b981" class="muscle-active"/>
                    <!-- Antebraço animado -->
                    <g class="anim-curl">
                        <line x1="120" y1="84" x2="120" y2="118" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="112" y="116" width="16" height="9" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                    </g>
                </svg>
            `,
            triceps: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <circle cx="120" cy="34" r="11" fill="url(#skinGrad)"/>
                    <rect x="106" y="47" width="28" height="48" rx="10" fill="url(#shirtGrad)"/>
                    <line x1="114" y1="95" x2="110" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="126" y1="95" x2="130" y2="142" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round"/>
                    <line x1="120" y1="54" x2="120" y2="68" stroke="url(#skinGrad)" stroke-width="9" stroke-linecap="round"/>
                    <circle cx="120" cy="61" r="6" fill="#10b981" class="muscle-active"/>
                    <g class="anim-triceps">
                        <line x1="120" y1="68" x2="120" y2="106" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round"/>
                        <rect x="112" y="104" width="16" height="9" rx="3" fill="#8b5cf6" stroke="#10b981" stroke-width="1.5"/>
                    </g>
                </svg>
            `,
            plank: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="26" y1="132" x2="214" y2="132" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <g class="anim-cardio">
                        <circle cx="172" cy="84" r="11" fill="url(#skinGrad)"/>
                        <line x1="100" y1="102" x2="160" y2="90" stroke="url(#shirtGrad)" stroke-width="18" stroke-linecap="round"/>
                        <ellipse cx="130" cy="100" rx="14" ry="6" fill="#10b981" class="muscle-active"/>
                        <line x1="46" y1="116" x2="100" y2="102" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round"/>
                        <polyline points="154,94 154,126 168,126" fill="none" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                </svg>
            `,
            crunch: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="26" y1="134" x2="214" y2="134" stroke="#374151" stroke-width="2.5" stroke-linecap="round"/>
                    <polyline points="132,122 158,90 178,130" fill="none" stroke="url(#shortsGrad)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                    <g class="anim-crunch">
                        <line x1="132" y1="122" x2="78" y2="122" stroke="url(#shirtGrad)" stroke-width="18" stroke-linecap="round"/>
                        <ellipse cx="108" cy="120" rx="12" ry="6" fill="#10b981" class="muscle-active"/>
                        <circle cx="62" cy="118" r="11" fill="url(#skinGrad)"/>
                    </g>
                </svg>
            `,
            cardio: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <line x1="40" y1="144" x2="200" y2="144" stroke="#374151" stroke-width="2" stroke-linecap="round"/>
                    <g class="anim-cardio">
                        <circle cx="120" cy="36" r="11" fill="url(#skinGrad)"/>
                        <rect x="106" y="49" width="28" height="44" rx="10" fill="url(#shirtGrad)"/>
                        <circle cx="120" cy="68" r="7" fill="#10b981" class="muscle-active"/>
                        <polyline points="82,72 106,60 134,60 158,72" fill="none" stroke="url(#skinGrad)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                        <polyline points="96,136 114,93 126,93 144,136" fill="none" stroke="url(#shortsGrad)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                </svg>
            `,
            default: `
                <svg viewBox="0 0 240 160" class="w-full max-w-[300px] h-auto">
                    ${defs}
                    <circle cx="120" cy="80" r="44" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-dasharray="10 6" class="muscle-active"/>
                    <rect x="84" y="76" width="72" height="8" rx="4" fill="url(#metalGrad)"/>
                    <rect x="72" y="60" width="12" height="40" rx="4" fill="#8b5cf6" stroke="#10b981" stroke-width="2"/>
                    <rect x="156" y="60" width="12" height="40" rx="4" fill="#8b5cf6" stroke="#10b981" stroke-width="2"/>
                </svg>
            `
        };

        return svgs[pattern] || svgs.default;
    }
}
