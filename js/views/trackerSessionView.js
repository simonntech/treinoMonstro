import { StorageService } from '../services/storageService.js';
import { VideoModal } from '../components/videoModal.js';
import { ExerciseAnimation } from '../components/exerciseAnimation.js';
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
        this.restSecondsLeft = 0;
        this.restTimerInterval = null;

        if (!this.session) {
            console.error('Nenhuma sessão de treino informada para o Tracker.');
        }
    }

    startRestTimer(seconds = 60) {
        if (this.restTimerInterval) {
            clearInterval(this.restTimerInterval);
            this.restTimerInterval = null;
        }
        this.restSecondsLeft = seconds;
        this.updateRestTimerUI();

        this.restTimerInterval = setInterval(() => {
            this.restSecondsLeft--;
            if (this.restSecondsLeft <= 0) {
                this.stopRestTimer();
            } else {
                this.updateRestTimerUI();
            }
        }, 1000);
    }

    stopRestTimer() {
        if (this.restTimerInterval) {
            clearInterval(this.restTimerInterval);
            this.restTimerInterval = null;
        }
        this.restSecondsLeft = 0;
        this.updateRestTimerUI();
    }

    updateRestTimerUI() {
        const banner = this.container.querySelector('#rest-timer-banner');
        if (!banner) return;

        if (this.restSecondsLeft > 0) {
            banner.classList.remove('hidden');
            const display = banner.querySelector('#rest-timer-display');
            const bar = banner.querySelector('#rest-timer-bar');
            if (display) display.textContent = `${this.restSecondsLeft}s`;
            if (bar) bar.style.width = `${(this.restSecondsLeft / 60) * 100}%`;
        } else {
            banner.classList.add('hidden');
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
                    ${(() => {
                        const firstIncomplete = this.session.exercises.findIndex(e => !(e.completedSets || []).every(Boolean));
                        const activeExIndex = firstIncomplete !== -1 ? firstIncomplete : 0;
                        return this.session.exercises.map((ex, exIdx) => {
                            const isAllDone = (ex.completedSets || []).every(Boolean);
                            const isActive = exIdx === activeExIndex;
                            const cardClasses = isAllDone
                                ? 'p-3.5 border border-monstro-green/70 bg-monstro-gray/90 opacity-85'
                                : isActive
                                    ? 'p-5 border-2 border-monstro-purple bg-monstro-gray shadow-xl shadow-monstro-purple/20'
                                    : 'p-3.5 border border-gray-700 bg-monstro-gray opacity-85';
                            const animHeight = isActive ? 'h-56' : 'h-24';

                            return `
                            <div class="rounded-2xl shadow-md transition-all ${cardClasses}">
                                <!-- Topo do Card -->
                                <div class="flex items-start justify-between mb-3">
                                    <div class="flex-1 pr-2">
                                        <div class="flex items-center gap-2">
                                            ${isActive && !isAllDone ? '<span class="px-2 py-0.5 rounded-full bg-monstro-purple/20 border border-monstro-purple text-monstro-purple text-[10px] font-black uppercase">Em execução</span>' : ''}
                                            <h3 class="font-bold ${isActive ? 'text-lg' : 'text-base'} text-white leading-tight">${ex.name}</h3>
                                            ${isAllDone ? '<span class="text-monstro-green font-bold text-xs">✓ Concluído</span>' : ''}
                                        </div>
                                        <div class="flex items-center gap-2 mt-0.5">
                                            <span class="text-[11px] text-gray-400 uppercase font-bold tracking-wider">${ex.muscleGroup}</span>
                                            <span class="text-xs text-gray-500">•</span>
                                            <span class="text-xs text-monstro-green font-bold">Meta: ${ex.series} séries de ${ex.repetitions} reps</span>
                                        </div>
                                    </div>
                                </div>

                                ${isActive && !isAllDone ? `
                                <!-- Demonstração Visual do Exercício -->
                                <div class="btn-play-video-tracker cursor-pointer w-full h-56 rounded-xl overflow-hidden border border-gray-800 hover:border-monstro-purple/60 transition-all mb-3" data-id="${ex.id}" title="Toque para ampliar">
                                    ${ExerciseAnimation.render(ex)}
                                </div>
                                ` : ''}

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
                        }).join('');
                    })()}
                </div>

                <!-- Card Flutuante de Descanso 60s (por cima de tudo) -->
                <div id="rest-timer-banner" class="${this.restSecondsLeft > 0 ? '' : 'hidden'} fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 bg-monstro-gray/95 backdrop-blur-md border-2 border-monstro-purple rounded-2xl p-4 shadow-2xl shadow-black/80">
                    <div class="flex items-center justify-between mb-2">
                        <div class="flex items-center gap-2.5">
                            <span class="w-3 h-3 rounded-full bg-monstro-green animate-pulse"></span>
                            <div>
                                <span class="block text-xs font-black uppercase tracking-wider text-white">Descanso da Série</span>
                                <span class="block text-[11px] text-gray-400">Prepare-se para a próxima</span>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <span id="rest-timer-display" class="text-2xl font-black text-monstro-green tabular-nums">${this.restSecondsLeft}s</span>
                            <button id="btn-skip-rest" class="w-8 h-8 flex items-center justify-center rounded-full bg-monstro-black text-gray-300 hover:text-white hover:bg-monstro-purple border border-gray-700 text-xs font-bold transition-colors" title="Pular descanso">✕</button>
                        </div>
                    </div>
                    <div class="w-full h-2 bg-monstro-black rounded-full overflow-hidden">
                        <div id="rest-timer-bar" class="h-full bg-gradient-to-r from-monstro-purple to-monstro-green transition-all duration-1000 ease-linear" style="width: ${(this.restSecondsLeft / 60) * 100}%"></div>
                    </div>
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
            this.stopRestTimer();
            StorageService.setActiveSession(this.session);
            this.onExit();
        });

        // Pular descanso
        const skipRestBtn = this.container.querySelector('#btn-skip-rest');
        if (skipRestBtn) {
            skipRestBtn.addEventListener('click', () => this.stopRestTimer());
        }

        // Cancelar / Descartar Sessão
        this.container.querySelector('#btn-discard-session').addEventListener('click', () => {
            ConfirmModal.show({
                title: 'Cancelar Treino?',
                message: 'Se cancelar agora, o progresso desta sessão não será salvo no histórico de treinos.',
                confirmText: 'Sim, Cancelar Treino',
                isDanger: true,
                onConfirm: () => {
                    this.stopRestTimer();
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
                    if (ex.completedSets[setIdx]) {
                        this.startRestTimer(60);
                    }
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
                    this.stopRestTimer();
                    const finishedRecord = StorageService.saveFinishedSession(this.session);
                    this.onFinish(finishedRecord);
                }
            });
        });
    }
}
