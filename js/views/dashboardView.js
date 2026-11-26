import { StorageService } from '../services/storageService.js';
import { SettingsModal } from '../components/settingsModal.js';
import { VideoModal } from '../components/videoModal.js';
import { exercisesDB } from '../data/exercisesDB.js';
import { ConfirmModal } from '../components/confirmModal.js';

/**
 * DashboardView - Hub principal do Monstro
 * Exibe o plano ativo com abas dos dias, botão de iniciar treino, sessão em andamento e histórico.
 */
export class DashboardView {
    constructor(container, { onStartDay, onResumeSession, onChangePlan, onReload }) {
        this.container = container;
        this.onStartDay = onStartDay;
        this.onResumeSession = onResumeSession;
        this.onChangePlan = onChangePlan;
        this.onReload = onReload;

        this.selectedDayIndex = 0;
    }

    render() {
        const userName = StorageService.getUserName() || 'Monstro';
        const plan = StorageService.getWorkoutPlan();
        const activeSession = StorageService.getActiveSession();
        const history = StorageService.getHistory();

        if (!plan) {
            console.warn('DashboardView carregada sem plano ativo.');
            this.onChangePlan();
            return;
        }

        const selectedDay = plan.days[this.selectedDayIndex] || plan.days[0];
        const dayExercises = selectedDay.exerciseIds.map(id => {
            const base = exercisesDB.find(e => e.id === id) || {
                id,
                name: 'Exercício',
                muscleGroup: 'Geral',
                series: 3,
                repetitions: 12,
                description: '',
                videoLink: ''
            };
            const custom = (selectedDay.exercisesCustom || []).find(c => c.id === id);
            return {
                ...base,
                series: custom ? custom.series : base.series,
                repetitions: custom ? custom.repetitions : base.repetitions
            };
        });

        this.container.innerHTML = `
            <div class="flex flex-col animate-fadeIn pb-12">
                <!-- Header Superior -->
                <header class="flex items-center justify-between mb-5">
                    <div>
                        <span class="text-xs uppercase font-bold text-monstro-purple tracking-wider">Treino Monstro</span>
                        <h1 class="text-2xl font-black text-white leading-tight">
                            E aí, <span class="text-monstro-green">${userName}</span>!
                        </h1>
                    </div>
                    <button id="btn-dashboard-settings" class="p-2.5 rounded-xl bg-monstro-gray border border-gray-700 hover:border-monstro-purple text-gray-300 hover:text-white transition-colors" title="Configurações e Dados">
                        ⚙️
                    </button>
                </header>

                <!-- Banner de Treino em Andamento (se houver) -->
                ${activeSession ? `
                    <div class="mb-5 bg-gradient-to-r from-monstro-purple/30 to-monstro-green/20 border-2 border-monstro-green rounded-2xl p-4 shadow-lg animate-pulse">
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <span class="text-[10px] font-black uppercase tracking-wider text-monstro-green">⚠️ Treino Não Finalizado</span>
                                <h3 class="text-base font-black text-white">${activeSession.dayTitle || `Treino ${activeSession.dayLetter}`}</h3>
                            </div>
                            <span class="text-xl">⏱️</span>
                        </div>
                        <p class="text-xs text-gray-300 mb-3">Você iniciou este treino recentemente e ainda não finalizou.</p>
                        <div class="flex gap-2">
                            <button id="btn-resume-session" class="flex-1 py-2.5 px-3 rounded-xl bg-monstro-green hover:bg-green-400 text-monstro-black font-black text-xs uppercase tracking-wider shadow-md">
                                Continuar Treino
                            </button>
                            <button id="btn-discard-banner" class="py-2.5 px-3 rounded-xl bg-monstro-black/60 hover:bg-red-950/60 text-red-400 border border-gray-700 text-xs font-bold">
                                Descartar
                            </button>
                        </div>
                    </div>
                ` : ''}

                <!-- Card Principal do Treino Ativo -->
                <div class="bg-monstro-gray rounded-2xl border border-gray-700 shadow-xl overflow-hidden mb-6">
                    <div class="p-5 pb-3">
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-[11px] font-bold uppercase tracking-wider text-monstro-green">
                                Plano Ativo • ${plan.type || 'ABC'}
                            </span>
                            <button id="btn-change-plan-quick" class="text-xs text-monstro-purple hover:text-white font-bold transition-colors">
                                Trocar Plano
                            </button>
                        </div>
                        <h2 class="text-xl font-black text-white mb-3">${plan.name}</h2>

                        <!-- Abas dos Dias (A, B, C...) -->
                        <div class="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
                            ${plan.days.map((day, idx) => `
                                <button 
                                    class="dash-day-btn flex-1 min-w-[70px] py-2.5 px-3 rounded-xl font-black text-xs uppercase transition-all flex items-center justify-center gap-1.5 border ${
                                        this.selectedDayIndex === idx
                                            ? 'bg-monstro-green text-monstro-black border-monstro-green shadow-md shadow-monstro-green/20'
                                            : 'bg-monstro-black text-gray-300 border-gray-700 hover:border-gray-500'
                                    }"
                                    data-index="${idx}"
                                >
                                    <span>Treino ${day.letter}</span>
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Detalhes do Dia Selecionado -->
                    <div class="p-5 pt-2 bg-monstro-black/50 border-t border-gray-800">
                        <div class="flex items-center justify-between mb-3">
                            <div>
                                <h3 class="text-base font-black text-white">${selectedDay.title}</h3>
                                <p class="text-xs text-gray-400">${dayExercises.length} exercícios programados</p>
                            </div>
                        </div>

                        <!-- Lista de Exercícios com Vídeo -->
                        <div class="space-y-2 mb-5">
                            ${dayExercises.map(ex => `
                                <div class="bg-monstro-gray/90 p-3 rounded-xl border border-gray-800 flex items-center justify-between gap-3">
                                    <div class="flex-1">
                                        <h4 class="font-bold text-sm text-white">${ex.name}</h4>
                                        <div class="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                                            <span class="uppercase text-[10px] bg-monstro-black px-1.5 py-0.5 rounded text-gray-300">${ex.muscleGroup}</span>
                                            <span>•</span>
                                            <span class="text-monstro-green font-bold">${ex.series}x${ex.repetitions}</span>
                                        </div>
                                    </div>
                                    <button class="dash-video-btn p-2 rounded-xl bg-monstro-black text-monstro-purple hover:text-white border border-gray-700 hover:border-monstro-purple transition-colors" data-id="${ex.id}" title="Ver demonstração em vídeo">
                                        ▶
                                    </button>
                                </div>
                            `).join('')}
                        </div>

                        <!-- Botão Iniciar Treino do Dia -->
                        <button id="btn-start-day" class="w-full bg-monstro-green hover:bg-green-400 text-monstro-black font-black py-4 px-4 rounded-xl text-sm uppercase tracking-wider shadow-lg shadow-monstro-green/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                            <span>⚡</span> Iniciar Treino ${selectedDay.letter} Agora
                        </button>
                    </div>
                </div>

                <!-- Seção Histórico de Treinos -->
                <div class="bg-monstro-gray rounded-2xl border border-gray-700 p-5 shadow-lg">
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex items-center gap-2">
                            <span class="text-xl">📋</span>
                            <h3 class="text-base font-black text-white">Histórico de Treinos</h3>
                        </div>
                        <span class="text-xs font-bold text-gray-400">${history.length} feito(s)</span>
                    </div>

                    ${history.length === 0 ? `
                        <div class="text-center py-6 px-4 bg-monstro-black/40 rounded-xl border border-dashed border-gray-800">
                            <span class="text-3xl block mb-2">💪</span>
                            <p class="text-sm font-bold text-white mb-1">Nenhum treino registrado ainda</p>
                            <p class="text-xs text-gray-400">Complete seu primeiro treino acima para registrar o dia e os exercícios feitos!</p>
                        </div>
                    ` : `
                        <div class="space-y-3">
                            ${history.slice(0, 5).map((record, idx) => {
                                const recDate = new Date(record.completedAt || record.dataFim || record.startedAt || Date.now());
                                const dateFormatted = recDate.toLocaleDateString('pt-BR', {
                                    day: '2-digit',
                                    month: 'short',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                });

                                const doneSets = (record.exercises || []).reduce((acc, ex) => {
                                    return acc + ((ex.completedSets || []).filter(Boolean).length);
                                }, 0);

                                return `
                                    <div class="history-card bg-monstro-black/60 hover:bg-monstro-black/90 cursor-pointer p-3.5 rounded-xl border border-gray-800 hover:border-gray-700 transition-all flex items-center justify-between" data-index="${idx}">
                                        <div class="flex-1">
                                            <div class="flex items-center gap-2">
                                                <span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-monstro-green/20 text-monstro-green uppercase">
                                                    Treino ${record.dayLetter || 'OK'}
                                                </span>
                                                <h4 class="font-bold text-sm text-white">${record.dayTitle || record.planName || 'Treino Concluído'}</h4>
                                            </div>
                                            <p class="text-xs text-gray-400 mt-1">
                                                📅 ${dateFormatted} • <strong class="text-gray-300">${(record.exercises || []).length} exercícios</strong> (${doneSets} séries)
                                            </p>
                                        </div>
                                        <span class="text-monstro-purple text-xs font-bold pl-2">Ver ➔</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
            </div>
        `;

        this.attachEvents(plan, selectedDay);
    }

    attachEvents(plan, selectedDay) {
        // Configurações
        this.container.querySelector('#btn-dashboard-settings').addEventListener('click', () => {
            SettingsModal.open(() => this.onReload());
        });

        // Troca de Dia no Dashboard
        this.container.querySelectorAll('.dash-day-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectedDayIndex = parseInt(btn.getAttribute('data-index'), 10);
                this.render();
            });
        });

        // Assistir Vídeo
        this.container.querySelectorAll('.dash-video-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const ex = exercisesDB.find(x => x.id === id);
                if (ex) VideoModal.open(ex);
            });
        });

        // Trocar Plano
        this.container.querySelector('#btn-change-plan-quick').addEventListener('click', () => {
            this.onChangePlan();
        });

        // Iniciar Treino do Dia
        this.container.querySelector('#btn-start-day').addEventListener('click', () => {
            this.onStartDay(plan, selectedDay);
        });

        // Clique no Card de Histórico para ver detalhes
        const history = StorageService.getHistory();
        this.container.querySelectorAll('.history-card').forEach(card => {
            card.addEventListener('click', () => {
                const idx = parseInt(card.getAttribute('data-index'), 10);
                const record = history[idx];
                if (record) this.showHistoryDetailsModal(record);
            });
        });

        // Retomar Sessão do Banner
        const btnResume = this.container.querySelector('#btn-resume-session');
        if (btnResume) {
            btnResume.addEventListener('click', () => {
                this.onResumeSession();
            });
        }

        // Descartar Sessão do Banner
        const btnDiscard = this.container.querySelector('#btn-discard-banner');
        if (btnDiscard) {
            btnDiscard.addEventListener('click', () => {
                ConfirmModal.show({
                    title: 'Descartar Treino Não Finalizado?',
                    message: 'O progresso desse treino em andamento será removido.',
                    confirmText: 'Descartar',
                    isDanger: true,
                    onConfirm: () => {
                        StorageService.clearActiveSession();
                        this.render();
                    }
                });
            });
        }
    }

    /**
     * Modal para exibir o detalhamento completo de uma sessão do histórico
     */
    showHistoryDetailsModal(record) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn';

        const recDate = new Date(record.completedAt || record.dataFim || record.startedAt || Date.now());
        const dateFormatted = recDate.toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit'
        });

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-gray-700 rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden shadow-2xl p-5 text-white">
                <div class="flex items-center justify-between pb-3 border-b border-gray-700">
                    <div>
                        <span class="text-[10px] font-black uppercase text-monstro-green tracking-wider">Treino Realizado</span>
                        <h3 class="text-lg font-black text-white leading-tight">${record.dayTitle || record.planName || 'Detalhes do Treino'}</h3>
                        <p class="text-xs text-gray-400 capitalize">${dateFormatted}</p>
                    </div>
                    <button id="close-history-modal-btn" class="w-8 h-8 rounded-full bg-monstro-black text-gray-300 hover:text-white flex items-center justify-center">
                        ✕
                    </button>
                </div>

                <div class="overflow-y-auto py-4 flex-1 space-y-3 pr-1">
                    ${(record.exercises || []).map(ex => {
                        const doneCount = (ex.completedSets || []).filter(Boolean).length;
                        return `
                            <div class="bg-monstro-black/70 p-3.5 rounded-xl border border-gray-800">
                                <div class="flex items-start justify-between">
                                    <div>
                                        <h4 class="font-bold text-sm text-white">${ex.name}</h4>
                                        <span class="text-[11px] text-gray-400 uppercase font-semibold">${ex.muscleGroup || 'Geral'}</span>
                                    </div>
                                    <span class="text-xs font-bold ${doneCount > 0 ? 'text-monstro-green' : 'text-gray-500'}">
                                        ${doneCount}/${ex.series} séries feitas
                                    </span>
                                </div>
                                <div class="flex items-center gap-3 mt-2 pt-2 border-t border-gray-900 text-xs text-gray-400">
                                    ${ex.charge ? `<span>⚖️ Carga: <strong class="text-white">${ex.charge} kg</strong></span>` : '<span>⚖️ Carga livre/peso corporal</span>'}
                                    <span>🎯 Meta: ${ex.series}x${ex.repetitions}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>

                <div class="pt-3 border-t border-gray-800">
                    <button id="ok-history-modal-btn" class="w-full py-3 bg-monstro-purple hover:bg-purple-700 text-white font-bold uppercase text-xs rounded-xl">
                        Fechar
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => modal.remove();
        modal.querySelector('#close-history-modal-btn').addEventListener('click', close);
        modal.querySelector('#ok-history-modal-btn').addEventListener('click', close);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });
    }
}
