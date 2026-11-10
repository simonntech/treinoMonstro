import { StorageService } from '../services/storageService.js';
import { VideoModal } from '../components/videoModal.js';
import { ConfirmModal } from '../components/confirmModal.js';
import { exercisesDB } from '../data/exercisesDB.js';

/**
 * TrackerSessionView - Execução de treino em tempo real, registro de séries, carga e data
 */
export class TrackerSessionView {
    constructor(container, { session, onFinish, onCancel, onExit }) {
        this.container = container;
        this.onFinish = onFinish;
        this.onCancel = onCancel;
        this.onExit = onExit;

        // Se uma sessão foi passada, usa ela; senão busca do Storage
        this.session = session || StorageService.getActiveSession();

        if (!this.session) {
            console.error('Nenhuma sessão de treino informada para o Tracker.');
        }
    }

    /**
     * Prepara um objeto de sessão a partir do dia de um plano
     */
    static createSessionFromDay(workoutPlan, day) {
        const fullExercises = day.exerciseIds.map(id => {
            const base = exercisesDB.find(e => e.id === id) || {
                id,
                name: 'Exercício',
                muscleGroup: 'Geral',
                series: 3,
                repetitions: 12,
                videoLink: ''
            };

            // Se o plano tiver customizações de séries/reps
            const custom = (day.exercisesCustom || []).find(c => c.id === id);
            const seriesCount = custom ? custom.series : (base.series || 3);
            const repsCount = custom ? custom.repetitions : (base.repetitions || 12);

            return {
                id: base.id,
                name: base.name,
                muscleGroup: base.muscleGroup,
                description: base.description || '',
                videoLink: base.videoLink || '',
                series: seriesCount,
                repetitions: repsCount,
                charge: 0,
                completedSets: Array(seriesCount).fill(false)
            };
        });

        return {
            id: `session-${Date.now()}`,
            planId: workoutPlan.id,
            planName: workoutPlan.name,
            dayLetter: day.letter,
            dayTitle: day.title,
            startedAt: new Date().toISOString(),
            exercises: fullExercises
        };
    }

    render() {
        if (!this.session) {
            this.container.innerHTML = `
                <div class="text-center py-12 text-white">
                    <p class="text-gray-400 mb-4">Nenhum treino em andamento.</p>
                    <button id="btn-back-home" class="py-3 px-6 bg-monstro-purple rounded-xl font-bold uppercase text-xs">
                        Voltar ao Início
                    </button>
                </div>
            `;
            this.container.querySelector('#btn-back-home').addEventListener('click', () => this.onExit());
            return;
        }

        // Calcula progresso geral das séries
        let totalSets = 0;
        let doneSets = 0;
        this.session.exercises.forEach(ex => {
            totalSets += ex.series;
            doneSets += (ex.completedSets || []).filter(Boolean).length;
        });
        const progressPercent = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;

        // Data formatada legível
        const dateObj = new Date(this.session.startedAt || Date.now());
        const formattedDate = dateObj.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long'
        });

        this.container.innerHTML = `
            <div class="flex flex-col animate-fadeIn pb-32">
                <!-- Header Superior -->
                <header class="flex items-center justify-between mb-4">
                    <button id="btn-pause-exit" class="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-monstro-gray border border-gray-700 hover:border-gray-500 text-xs font-bold text-gray-300 hover:text-white transition-colors">
                        <span>⏸️</span> Salvar e Sair
                    </button>
                    <span class="text-xs font-bold uppercase tracking-wider text-monstro-green">Treino Ativo</span>
                    <button id="btn-discard-session" class="p-2 text-gray-500 hover:text-red-400 text-xs font-bold transition-colors" title="Cancelar este treino">
                        ✕ Cancelar
                    </button>
                </header>

                <!-- Identificação do Treino -->
                <div class="bg-monstro-gray p-4 rounded-2xl border border-monstro-purple/50 mb-4 shadow-lg">
                    <div class="flex items-center justify-between mb-1">
                        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-monstro-purple text-white uppercase tracking-wider">
                            Treino ${this.session.dayLetter}
                        </span>
                        <span class="text-xs text-gray-400 capitalize">${formattedDate}</span>
                    </div>
                    <h2 class="text-lg font-black text-white leading-tight mb-3">${this.session.dayTitle}</h2>

                    <!-- Barra de Progresso do Treino -->
                    <div>
                        <div class="flex justify-between items-center text-xs mb-1.5">
                            <span class="text-gray-400">Progresso do Treino:</span>
                            <span class="font-bold text-monstro-green">${doneSets} de ${totalSets} séries (${progressPercent}%)</span>
                        </div>
                        <div class="w-full h-2.5 bg-monstro-black rounded-full overflow-hidden border border-gray-800">
                            <div class="h-full bg-monstro-green rounded-full transition-all duration-300" style="width: ${progressPercent}%"></div>
                        </div>
                    </div>
                </div>

                <!-- Lista de Exercícios -->
                <div class="space-y-4">
                    ${this.session.exercises.map((ex, exIdx) => {
                        const isAllDone = (ex.completedSets || []).every(Boolean);
                        return `
                            <div class="bg-monstro-gray p-4 rounded-2xl border ${isAllDone ? 'border-monstro-green/70 bg-monstro-gray/90' : 'border-gray-700'} shadow-md transition-all">
                                <!-- Topo do Card -->
                                <div class="flex items-start justify-between mb-3">
                                    <div class="flex-1 pr-2">
                                        <div class="flex items-center gap-2">
                                            <h3 class="font-bold text-base text-white leading-tight">${ex.name}</h3>
                                            ${isAllDone ? '<span class="text-monstro-green font-bold text-xs">✓ Concluído</span>' : ''}
                                        </div>
                                        <div class="flex items-center gap-2 mt-0.5">
                                            <span class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">${ex.muscleGroup}</span>
                                            <span class="text-xs text-gray-500">•</span>
                                            <span class="text-xs text-monstro-green font-bold">Meta: ${ex.series} séries de ${ex.repetitions} reps</span>
                                        </div>
                                    </div>

                                    <!-- Botão de Vídeo -->
                                    <button class="btn-play-video-tracker flex items-center gap-1 py-1.5 px-2.5 bg-monstro-black hover:bg-gray-800 border border-monstro-purple/40 text-monstro-purple hover:text-white rounded-xl text-xs font-bold transition-colors" data-id="${ex.id}" title="Ver demonstração em vídeo">
                                        <span>▶</span> Vídeo
                                    </button>
                                </div>

                                <!-- Registro Opcional de Carga (kg) -->
                                <div class="flex items-center justify-between py-2 border-y border-gray-800/80 mb-3 text-xs">
                                    <span class="text-gray-400 font-semibold">Carga utilizada:</span>
                                    <div class="flex items-center gap-1.5">
                                        <input 
                                            type="number" 
                                            class="input-charge w-20 py-1 px-2 rounded-lg bg-monstro-black border border-gray-700 text-white font-bold text-center text-xs focus:outline-none focus:border-monstro-green"
                                            value="${ex.charge || ''}"
                                            placeholder="0"
                                            min="0"
                                            max="999"
                                            data-index="${exIdx}"
                                        >
                                        <span class="text-gray-400 font-bold">kg</span>
                                    </div>
                                </div>

                                <!-- Séries (Sets) -->
                                <div>
                                    <span class="block text-[11px] font-bold uppercase text-gray-400 mb-2">Toque na série concluída:</span>
                                    <div class="flex gap-2 flex-wrap">
                                        ${(ex.completedSets || []).map((isDone, setIdx) => `
                                            <button 
                                                class="set-btn w-11 h-11 rounded-xl font-black text-sm flex items-center justify-center transition-all ${
                                                    isDone 
                                                        ? 'bg-monstro-green text-monstro-black border-2 border-monstro-green shadow-md shadow-monstro-green/30 scale-105' 
                                                        : 'bg-monstro-black text-gray-400 border-2 border-monstro-purple/50 hover:border-monstro-purple'
                                                }"
                                                data-ex-index="${exIdx}"
                                                data-set-index="${setIdx}"
                                            >
                                                ${isDone ? '✓' : setIdx + 1}
                                            </button>
                                        `).join('')}
                                    </div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <!-- Botão Fixo de Finalizar Treino -->
                <div class="fixed bottom-0 left-0 right-0 p-4 bg-monstro-black/90 backdrop-blur-md border-t border-gray-800 z-40">
                    <div class="max-w-md mx-auto">
                        <button id="btn-finish-workout" class="w-full bg-monstro-purple hover:bg-purple-700 text-white font-black py-4 px-4 rounded-xl text-sm uppercase tracking-wider shadow-lg shadow-monstro-purple/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                            <span>🏁</span> Finalizar Treino Monstro
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.attachEvents();
    }

    attachEvents() {
        // Pausar / Salvar e Sair
        this.container.querySelector('#btn-pause-exit').addEventListener('click', () => {
            StorageService.setActiveSession(this.session);
            this.onExit();
        });

        // Cancelar / Descartar Sessão
        this.container.querySelector('#btn-discard-session').addEventListener('click', () => {
            ConfirmModal.show({
                title: 'Cancelar Treino?',
                message: 'Se cancelar agora, o progresso desta sessão não será salvo no histórico de treinos.',
                confirmText: 'Sim, Cancelar Treino',
                isDanger: true,
                onConfirm: () => {
                    StorageService.clearActiveSession();
                    this.onCancel();
                }
            });
        });

        // Abrir Vídeo
        this.container.querySelectorAll('.btn-play-video-tracker').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const ex = exercisesDB.find(x => x.id === id);
                if (ex) VideoModal.open(ex);
            });
        });

        // Digitar Carga
        this.container.querySelectorAll('.input-charge').forEach(input => {
            input.addEventListener('change', (e) => {
                const exIdx = parseInt(e.target.getAttribute('data-index'), 10);
                const val = parseFloat(e.target.value) || 0;
                if (this.session.exercises[exIdx]) {
                    this.session.exercises[exIdx].charge = val;
                    StorageService.setActiveSession(this.session);
                }
            });
        });

        // Alternar Série Concluída
        this.container.querySelectorAll('.set-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const exIdx = parseInt(btn.getAttribute('data-ex-index'), 10);
                const setIdx = parseInt(btn.getAttribute('data-set-index'), 10);
                const ex = this.session.exercises[exIdx];

                if (ex && ex.completedSets) {
                    ex.completedSets[setIdx] = !ex.completedSets[setIdx];
                    StorageService.setActiveSession(this.session);
                    this.render();
                }
            });
        });

        // Finalizar Treino
        this.container.querySelector('#btn-finish-workout').addEventListener('click', () => {
            let totalSets = 0;
            let doneSets = 0;
            this.session.exercises.forEach(ex => {
                totalSets += ex.series;
                doneSets += (ex.completedSets || []).filter(Boolean).length;
            });

            ConfirmModal.show({
                title: 'Finalizar Treino Monstro?',
                message: `Você completou ${doneSets} de ${totalSets} séries no Treino ${this.session.dayLetter}. Deseja registrar no seu histórico?`,
                confirmText: 'Concluir Treino!',
                isDanger: false,
                onConfirm: () => {
                    const finishedRecord = StorageService.saveFinishedSession(this.session);
                    this.onFinish(finishedRecord);
                }
            });
        });
    }
}
