import { PRESET_ROUTINES } from '../data/defaultRoutines.js';
import { StorageService } from '../services/storageService.js';
import { VideoModal } from '../components/videoModal.js';
import { exercisesDB } from '../data/exercisesDB.js';
import { SettingsModal } from '../components/settingsModal.js';

/**
 * ChoosePlanView - Escolha inicial entre Treinos Pré-definidos (ABC, ABCD, ABCDE, AB) ou Criar Treino Próprio
 */
export class ChoosePlanView {
    constructor(container, { onSelectPreset, onCreateCustom, onReload }) {
        this.container = container;
        this.onSelectPreset = onSelectPreset;
        this.onCreateCustom = onCreateCustom;
        this.onReload = onReload;
        this.selectedPresetIndex = 0;
    }

    render() {
        const userName = StorageService.getUserName() || 'Monstro';
        const selectedPreset = PRESET_ROUTINES[this.selectedPresetIndex] || PRESET_ROUTINES[0];

        this.container.innerHTML = `
            <div class="flex flex-col animate-fadeIn pb-8">
                <!-- Header Superior -->
                <div class="flex items-center justify-between mb-6">
                    <div>
                        <span class="text-xs uppercase font-bold text-monstro-purple tracking-wider">Novo Ciclo</span>
                        <h1 class="text-2xl font-black text-white leading-tight">
                            E aí, <span class="text-monstro-green">${userName}</span>!
                        </h1>
                    </div>
                    <button id="btn-open-settings" class="p-2.5 rounded-xl bg-monstro-gray border border-gray-700 hover:border-monstro-purple text-gray-300 hover:text-white transition-colors" title="Configurações">
                        ⚙️
                    </button>
                </div>

                <p class="text-sm text-gray-300 mb-5">
                    Escolha um dos nossos modelos prontos ou monte sua rotina do zero:
                </p>

                <!-- Opções Principais -->
                <div class="flex flex-col gap-5">
                    <!-- Opção 1: Modelos Prontos (ABC, ABCD, ABCDE, AB) -->
                    <div class="bg-monstro-gray border-2 border-monstro-green/40 hover:border-monstro-green rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all">
                        <div class="flex items-center justify-between mb-3">
                            <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-monstro-green/20 text-monstro-green uppercase tracking-wider">
                                ⚡ Treinos Prontos
                            </span>
                            <span class="text-xs text-gray-400 font-semibold">Escolha a divisão</span>
                        </div>

                        <!-- Abas de seleção rápida dos modelos prontos -->
                        <div class="grid grid-cols-4 gap-1.5 mb-4">
                            ${PRESET_ROUTINES.map((preset, idx) => `
                                <button
                                    class="preset-tab-btn py-2 px-1 rounded-xl font-black text-xs uppercase transition-all border ${
                                        this.selectedPresetIndex === idx
                                            ? 'bg-monstro-green text-monstro-black border-monstro-green shadow-md shadow-monstro-green/20'
                                            : 'bg-monstro-black text-gray-300 border-gray-700 hover:border-gray-500'
                                    }"
                                    data-index="${idx}"
                                >
                                    ${preset.type}
                                </button>
                            `).join('')}
                        </div>

                        <!-- Detalhes do modelo selecionado -->
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <span class="inline-block text-[11px] font-bold text-monstro-purple uppercase tracking-wider mb-0.5">
                                    ${selectedPreset.badge || '⭐ Pronto para Usar'}
                                </span>
                                <h3 class="text-lg font-black text-white leading-tight">${selectedPreset.name}</h3>
                            </div>
                            <span class="text-2xl">${selectedPreset.icon || '🔥'}</span>
                        </div>
                        <p class="text-xs text-gray-300 mb-4 leading-relaxed">
                            ${selectedPreset.description}
                        </p>

                        <!-- Resumo dos Dias do Preset selecionado -->
                        <div class="space-y-2 mb-4 bg-monstro-black/60 p-3 rounded-xl border border-gray-800 text-xs">
                            ${selectedPreset.days.map((day, dIdx) => `
                                <div class="flex items-center justify-between gap-2">
                                    <span class="font-bold ${dIdx % 2 === 0 ? 'text-monstro-green' : 'text-monstro-purple'} truncate">
                                        ${day.title.replace(/^Treino\s+/i, '')}
                                    </span>
                                    <span class="text-gray-400 shrink-0">${day.exerciseIds.length} exercícios</span>
                                </div>
                            `).join('')}
                        </div>

                        <div class="flex gap-2">
                            <button id="btn-preview-preset" class="flex-1 py-3 px-3 rounded-xl bg-monstro-black hover:bg-gray-800 text-gray-300 hover:text-white text-xs font-bold uppercase transition-colors border border-gray-700">
                                Ver Exercícios
                            </button>
                            <button id="btn-activate-preset" class="flex-[1.5] py-3 px-4 rounded-xl bg-monstro-green hover:bg-green-400 text-monstro-black font-black text-xs uppercase tracking-wider shadow-lg shadow-monstro-green/20 transition-all active:scale-[0.98]">
                                Ativar Treino ${selectedPreset.type}
                            </button>
                        </div>
                    </div>

                    <!-- Opção 2: Criar Treino Personalizado (ABC, ABCD, ABCDE, AB, Custom) -->
                    <div class="bg-monstro-gray border border-gray-700 hover:border-monstro-purple rounded-2xl p-5 shadow-lg transition-all">
                        <div class="flex items-start justify-between mb-2">
                            <div>
                                <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-monstro-purple/20 text-monstro-purple uppercase tracking-wider mb-1">
                                    Totalmente Customizável
                                </span>
                                <h3 class="text-xl font-black text-white">Criar Meu Próprio Treino</h3>
                            </div>
                            <span class="text-2xl">🛠️</span>
                        </div>
                        <p class="text-xs text-gray-300 mb-4 leading-relaxed">
                            Monte a sua própria divisão: escolha entre <strong>AB, ABC, ABCD, ABCDE</strong> ou personalizado, selecione exercícios do catálogo e ajuste séries e repetições.
                        </p>

                        <div class="flex items-center gap-2 mb-4 overflow-x-auto py-1 no-scrollbar text-xs">
                            <span class="px-2.5 py-1 rounded-lg bg-monstro-black border border-gray-700 text-gray-300 font-bold shrink-0">AB (2 dias)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-monstro-black border border-gray-700 text-gray-300 font-bold shrink-0">ABC (3 dias)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-monstro-black border border-gray-700 text-gray-300 font-bold shrink-0">ABCD (4 dias)</span>
                            <span class="px-2.5 py-1 rounded-lg bg-monstro-black border border-gray-700 text-gray-300 font-bold shrink-0">ABCDE (5 dias)</span>
                        </div>

                        <button id="btn-create-custom" class="w-full py-3.5 px-4 rounded-xl bg-monstro-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-monstro-purple/20 transition-all active:scale-[0.98]">
                            Montar Treino do Meu Jeito
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Eventos
        this.container.querySelector('#btn-open-settings').addEventListener('click', () => {
            SettingsModal.open(() => this.onReload());
        });

        this.container.querySelectorAll('.preset-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.selectedPresetIndex = parseInt(btn.getAttribute('data-index'), 10);
                this.render();
            });
        });

        this.container.querySelector('#btn-activate-preset').addEventListener('click', () => {
            StorageService.setWorkoutPlan(selectedPreset);
            this.onSelectPreset(selectedPreset);
        });

        this.container.querySelector('#btn-create-custom').addEventListener('click', () => {
            this.onCreateCustom();
        });

        this.container.querySelector('#btn-preview-preset').addEventListener('click', () => {
            this.showPreviewModal(selectedPreset);
        });
    }

    showPreviewModal(routine) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn';

        const daysHtml = routine.days.map(day => {
            const exercises = day.exerciseIds.map(id => exercisesDB.find(e => e.id === id)).filter(Boolean);
            return `
                <div class="mb-4 bg-monstro-black/60 p-4 rounded-xl border border-gray-800">
                    <h4 class="font-black text-monstro-green text-sm uppercase mb-2">${day.title}</h4>
                    <ul class="space-y-1.5 text-xs text-gray-300">
                        ${exercises.map(ex => `
                            <li class="flex items-center justify-between py-1 border-b border-gray-900/60 last:border-0">
                                <span class="font-semibold text-white">• ${ex.name}</span>
                                <div class="flex items-center gap-2">
                                    <span class="text-gray-400">${ex.series}x${ex.repetitions}</span>
                                    <button class="preview-video-btn text-monstro-purple hover:text-white p-1" data-id="${ex.id}" title="Visualizar exercício">
                                        ▶
                                    </button>
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            `;
        }).join('');

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-gray-700 rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden shadow-2xl p-5 text-white">
                <div class="flex items-center justify-between pb-3 border-b border-gray-700">
                    <div>
                        <h3 class="text-lg font-black text-monstro-green leading-tight">${routine.name}</h3>
                        <p class="text-xs text-gray-400">Visualização dos exercícios de cada dia</p>
                    </div>
                    <button id="close-preview-btn" class="w-8 h-8 rounded-full bg-monstro-black text-gray-300 hover:text-white flex items-center justify-center">
                        ✕
                    </button>
                </div>

                <div class="overflow-y-auto py-4 flex-1 pr-1">
                    ${daysHtml}
                </div>

                <div class="pt-3 border-t border-gray-700">
                    <button id="activate-from-preview-btn" class="w-full py-3.5 bg-monstro-green hover:bg-green-400 text-monstro-black font-black uppercase tracking-wider rounded-xl text-xs">
                        Ativar Este Treino Agora
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => modal.remove();
        modal.querySelector('#close-preview-btn').addEventListener('click', close);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });

        // Botões de visualização dentro do preview
        modal.querySelectorAll('.preview-video-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = btn.getAttribute('data-id');
                const ex = exercisesDB.find(x => x.id === id);
                if (ex) VideoModal.open(ex);
            });
        });

        modal.querySelector('#activate-from-preview-btn').addEventListener('click', () => {
            StorageService.setWorkoutPlan(routine);
            close();
            this.onSelectPreset(routine);
        });
    }
}
