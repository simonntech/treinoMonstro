import { ROUTINE_TEMPLATES } from '../data/defaultRoutines.js';
import { exercisesDB, MUSCLE_GROUPS } from '../data/exercisesDB.js';
import { StorageService } from '../services/storageService.js';
import { VideoModal } from '../components/videoModal.js';
import { ConfirmModal } from '../components/confirmModal.js';

/**
 * CreateWorkoutView - Criação e personalização de planos de treino (ABC, ABCD, ABCDE, etc.)
 */
export class CreateWorkoutView {
    constructor(container, { onSave, onCancel }) {
        this.container = container;
        this.onSave = onSave;
        this.onCancel = onCancel;

        // Estado da tela de criação
        this.selectedType = 'ABC';
        this.activeDayIndex = 0;
        this.routineName = 'Meu Treino Monstro';
        this.days = [];

        this.initDaysFromType(this.selectedType);
    }

    initDaysFromType(type) {
        this.selectedType = type;
        const template = ROUTINE_TEMPLATES.find(t => t.type === type) || ROUTINE_TEMPLATES[0];
        
        this.days = template.suggestedDays.map(d => ({
            letter: d.letter,
            title: d.title,
            exercises: [] // Array de { id, name, muscleGroup, series, repetitions, videoLink }
        }));

        this.activeDayIndex = 0;
    }

    render() {
        const activeDay = this.days[this.activeDayIndex] || this.days[0];

        this.container.innerHTML = `
            <div class="flex flex-col animate-fadeIn pb-28">
                <!-- Header -->
                <header class="flex items-center justify-between mb-5">
                    <button id="btn-back" class="flex items-center gap-1 text-sm font-bold text-monstro-purple hover:text-white transition-colors">
                        <span>←</span> Voltar
                    </button>
                    <h1 class="text-xl font-black text-monstro-green uppercase tracking-tight">Montar Treino</h1>
                    <div class="w-12"></div>
                </header>

                <!-- Escolha da Divisão (ABC, ABCD, ABCDE...) -->
                <div class="mb-5 bg-monstro-gray p-4 rounded-2xl border border-gray-700">
                    <label class="block text-xs font-bold uppercase text-gray-400 mb-2">Estrutura do Treino:</label>
                    <div class="grid grid-cols-4 sm:grid-cols-5 gap-2">
                        ${ROUTINE_TEMPLATES.map(tpl => `
                            <button 
                                class="type-btn py-2 px-1 text-xs font-black rounded-xl border text-center transition-all ${
                                    this.selectedType === tpl.type 
                                        ? 'bg-monstro-purple text-white border-monstro-purple shadow-md shadow-monstro-purple/30' 
                                        : 'bg-monstro-black text-gray-400 border-gray-700 hover:text-white'
                                }"
                                data-type="${tpl.type}"
                            >
                                ${tpl.type}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <!-- Abas dos Dias (A, B, C...) -->
                <div class="mb-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                    ${this.days.map((day, idx) => `
                        <button 
                            class="day-tab-btn flex-1 min-w-[64px] py-2.5 px-3 rounded-xl font-black text-sm uppercase transition-all flex items-center justify-center gap-1.5 border ${
                                this.activeDayIndex === idx
                                    ? 'bg-monstro-green text-monstro-black border-monstro-green shadow-md shadow-monstro-green/20'
                                    : 'bg-monstro-gray text-gray-300 border-gray-700 hover:border-gray-500'
                            }"
                            data-index="${idx}"
                        >
                            <span>Treino ${day.letter}</span>
                            <span class="text-[10px] px-1.5 py-0.2 rounded-full ${this.activeDayIndex === idx ? 'bg-monstro-black/20 text-monstro-black' : 'bg-monstro-black text-monstro-green'} font-bold">
                                ${day.exercises.length}
                            </span>
                        </button>
                    `).join('')}
                </div>

                <!-- Painel do Dia Ativo -->
                <div class="bg-monstro-gray p-4 rounded-2xl border border-gray-700 mb-6">
                    <div class="mb-4">
                        <label class="block text-[11px] font-bold uppercase text-gray-400 mb-1">Título do Treino ${activeDay.letter}:</label>
                        <input 
                            type="text" 
                            id="day-title-input" 
                            value="${activeDay.title}" 
                            class="w-full p-2.5 rounded-xl bg-monstro-black border border-gray-700 text-white font-bold text-sm focus:outline-none focus:border-monstro-green"
                            placeholder="Ex: Peito e Tríceps"
                        >
                    </div>

                    <!-- Lista de Exercícios do Dia -->
                    <div class="space-y-3 mb-4" id="day-exercises-container">
                        ${activeDay.exercises.length === 0 ? `
                            <div class="text-center py-8 px-4 border border-dashed border-gray-700 rounded-xl bg-monstro-black/40">
                                <span class="text-3xl block mb-2">🏋️</span>
                                <p class="text-sm font-bold text-white mb-1">Nenhum exercício no Treino ${activeDay.letter}</p>
                                <p class="text-xs text-gray-400">Adicione os exercícios focados neste dia clicando no botão abaixo.</p>
                            </div>
                        ` : activeDay.exercises.map((ex, exIdx) => `
                            <div class="bg-monstro-black/70 p-3.5 rounded-xl border border-gray-800 flex flex-col gap-2.5">
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center gap-2">
                                        <button class="btn-play-video text-monstro-purple hover:text-white p-1" data-id="${ex.id}" title="Visualizar exercício">
                                            ▶
                                        </button>
                                        <div>
                                            <h4 class="font-bold text-sm text-white leading-tight">${ex.name}</h4>
                                            <span class="text-[11px] text-gray-400 uppercase tracking-wider">${ex.muscleGroup}</span>
                                        </div>
                                    </div>
                                    <button class="btn-remove-exercise text-gray-500 hover:text-red-400 p-1 text-sm transition-colors" data-index="${exIdx}" title="Remover exercício">
                                        🗑️
                                    </button>
                                </div>

                                <!-- Controles de Séries e Repetições -->
                                <div class="flex items-center justify-between pt-2 border-t border-gray-800/80 text-xs">
                                    <div class="flex items-center gap-2">
                                        <span class="text-gray-400">Séries:</span>
                                        <div class="flex items-center bg-monstro-gray rounded-lg overflow-hidden border border-gray-700">
                                            <button class="btn-adjust-series px-2 py-1 hover:bg-gray-700 text-white font-bold" data-index="${exIdx}" data-delta="-1">-</button>
                                            <span class="px-2 font-bold text-monstro-green">${ex.series}</span>
                                            <button class="btn-adjust-series px-2 py-1 hover:bg-gray-700 text-white font-bold" data-index="${exIdx}" data-delta="1">+</button>
                                        </div>
                                    </div>

                                    <div class="flex items-center gap-2">
                                        <span class="text-gray-400">Reps:</span>
                                        <div class="flex items-center bg-monstro-gray rounded-lg overflow-hidden border border-gray-700">
                                            <button class="btn-adjust-reps px-2 py-1 hover:bg-gray-700 text-white font-bold" data-index="${exIdx}" data-delta="-1">-</button>
                                            <span class="px-2 font-bold text-monstro-green">${ex.repetitions}</span>
                                            <button class="btn-adjust-reps px-2 py-1 hover:bg-gray-700 text-white font-bold" data-index="${exIdx}" data-delta="1">+</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <!-- Botão Adicionar Exercício -->
                    <button id="btn-open-picker" class="w-full py-3 px-4 rounded-xl bg-monstro-black hover:bg-gray-800 text-monstro-green border border-monstro-green/40 hover:border-monstro-green font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all">
                        <span>➕</span> Adicionar Exercício ao Treino ${activeDay.letter}
                    </button>
                </div>

                <!-- Botão Fixo de Salvar -->
                <div class="fixed bottom-0 left-0 right-0 p-4 bg-monstro-black/90 backdrop-blur-md border-t border-gray-800 z-40">
                    <div class="max-w-md mx-auto">
                        <button id="btn-save-workout" class="w-full bg-monstro-green hover:bg-green-400 text-monstro-black font-black py-4 px-4 rounded-xl text-sm uppercase tracking-wider shadow-lg shadow-monstro-green/20 active:scale-[0.98] transition-all">
                            Salvar Treino Monstro
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.attachEvents();
    }

    attachEvents() {
        const activeDay = this.days[this.activeDayIndex];

        // Voltar
        this.container.querySelector('#btn-back').addEventListener('click', () => {
            this.onCancel();
        });

        // Troca de tipo (ABC, ABCD, etc.)
        this.container.querySelectorAll('.type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const type = btn.getAttribute('data-type');
                if (type === this.selectedType) return;

                const hasExercises = this.days.some(d => d.exercises.length > 0);
                if (hasExercises) {
                    ConfirmModal.show({
                        title: 'Mudar Estrutura?',
                        message: 'Ao alterar a divisão agora, a configuração dos dias será reiniciada. Deseja continuar?',
                        confirmText: 'Mudar Divisão',
                        isDanger: true,
                        onConfirm: () => {
                            this.initDaysFromType(type);
                            this.render();
                        }
                    });
                } else {
                    this.initDaysFromType(type);
                    this.render();
                }
            });
        });

        // Troca de aba do dia (A, B, C...)
        this.container.querySelectorAll('.day-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.activeDayIndex = parseInt(btn.getAttribute('data-index'), 10);
                this.render();
            });
        });

        // Input de título do dia
        const titleInput = this.container.querySelector('#day-title-input');
        if (titleInput) {
            titleInput.addEventListener('input', (e) => {
                activeDay.title = e.target.value;
            });
        }

        // Assistir vídeo
        this.container.querySelectorAll('.btn-play-video').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const ex = exercisesDB.find(x => x.id === id);
                if (ex) VideoModal.open(ex);
            });
        });

        // Remover exercício
        this.container.querySelectorAll('.btn-remove-exercise').forEach(btn => {
            btn.addEventListener('click', () => {
                const exIdx = parseInt(btn.getAttribute('data-index'), 10);
                activeDay.exercises.splice(exIdx, 1);
                this.render();
            });
        });

        // Ajustar séries
        this.container.querySelectorAll('.btn-adjust-series').forEach(btn => {
            btn.addEventListener('click', () => {
                const exIdx = parseInt(btn.getAttribute('data-index'), 10);
                const delta = parseInt(btn.getAttribute('data-delta'), 10);
                const ex = activeDay.exercises[exIdx];
                if (ex) {
                    ex.series = Math.max(1, Math.min(10, ex.series + delta));
                    this.render();
                }
            });
        });

        // Ajustar repetições
        this.container.querySelectorAll('.btn-adjust-reps').forEach(btn => {
            btn.addEventListener('click', () => {
                const exIdx = parseInt(btn.getAttribute('data-index'), 10);
                const delta = parseInt(btn.getAttribute('data-delta'), 10);
                const ex = activeDay.exercises[exIdx];
                if (ex) {
                    ex.repetitions = Math.max(1, Math.min(50, ex.repetitions + delta));
                    this.render();
                }
            });
        });

        // Abrir seletor de exercícios
        this.container.querySelector('#btn-open-picker').addEventListener('click', () => {
            this.openExercisePickerModal();
        });

        // Salvar Treino
        this.container.querySelector('#btn-save-workout').addEventListener('click', () => {
            // Validações
            const emptyDay = this.days.find(d => d.exercises.length === 0);
            if (emptyDay) {
                alert(`O Treino ${emptyDay.letter} ainda não possui exercícios! Adicione pelo menos 1 exercício para cada dia.`);
                return;
            }

            const workoutPlan = {
                id: `custom-${Date.now()}`,
                name: `Meu Treino ${this.selectedType}`,
                type: this.selectedType,
                isPreset: false,
                createdAt: new Date().toISOString(),
                days: this.days.map(d => ({
                    letter: d.letter,
                    title: d.title || `Treino ${d.letter}`,
                    exerciseIds: d.exercises.map(e => e.id),
                    exercisesCustom: d.exercises.map(e => ({
                        id: e.id,
                        series: e.series,
                        repetitions: e.repetitions
                    }))
                }))
            };

            StorageService.setWorkoutPlan(workoutPlan);
            this.onSave(workoutPlan);
        });
    }

    /**
     * Modal para selecionar exercícios com filtros por músculo e busca
     */
    openExercisePickerModal() {
        const activeDay = this.days[this.activeDayIndex];
        const existing = document.getElementById('exercise-picker-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'exercise-picker-modal';
        modal.className = 'fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn';

        let selectedMuscleFilter = 'todos';
        let searchQuery = '';

        const renderList = () => {
            const listContainer = modal.querySelector('#picker-exercises-list');
            const filtered = exercisesDB.filter(ex => {
                const matchMuscle = selectedMuscleFilter === 'todos' || ex.muscleGroup === selectedMuscleFilter;
                const matchSearch = !searchQuery || ex.name.toLowerCase().includes(searchQuery.toLowerCase()) || ex.description.toLowerCase().includes(searchQuery.toLowerCase());
                return matchMuscle && matchSearch;
            });

            if (filtered.length === 0) {
                listContainer.innerHTML = `
                    <div class="text-center py-10 text-gray-400 text-sm">
                        Nenhum exercício encontrado.
                    </div>
                `;
                return;
            }

            listContainer.innerHTML = filtered.map(ex => {
                const isAlreadyAdded = activeDay.exercises.some(e => e.id === ex.id);
                return `
                    <div class="p-3 rounded-xl bg-monstro-black/70 border ${isAlreadyAdded ? 'border-monstro-green/60' : 'border-gray-800'} flex items-center justify-between gap-3">
                        <div class="flex-1">
                            <div class="flex items-center gap-2">
                                <h4 class="font-bold text-sm text-white">${ex.name}</h4>
                                <span class="text-[10px] uppercase font-bold text-gray-400 bg-gray-800 px-1.5 py-0.5 rounded">${ex.muscleGroup}</span>
                            </div>
                            <p class="text-xs text-gray-400 mt-0.5 line-clamp-1">${ex.description}</p>
                            <span class="text-[11px] text-monstro-green font-bold">${ex.series} séries x ${ex.repetitions} reps padrão</span>
                        </div>

                        <div class="flex items-center gap-2">
                            <button class="picker-video-btn p-2 rounded-lg bg-gray-800 text-monstro-purple hover:text-white transition-colors" data-id="${ex.id}" title="Visualizar exercício">
                                ▶
                            </button>
                            <button 
                                class="picker-toggle-btn py-1.5 px-3 rounded-lg text-xs font-black uppercase transition-all ${
                                    isAlreadyAdded 
                                        ? 'bg-red-600/30 text-red-300 hover:bg-red-600/50' 
                                        : 'bg-monstro-green text-monstro-black hover:bg-green-400'
                                }" 
                                data-id="${ex.id}"
                            >
                                ${isAlreadyAdded ? 'Remover' : '+ Adicionar'}
                            </button>
                        </div>
                    </div>
                `;
            }).join('');

            // Eventos nos botões da lista
            listContainer.querySelectorAll('.picker-video-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = btn.getAttribute('data-id');
                    const ex = exercisesDB.find(x => x.id === id);
                    if (ex) VideoModal.open(ex);
                });
            });

            listContainer.querySelectorAll('.picker-toggle-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-id');
                    const ex = exercisesDB.find(x => x.id === id);
                    const idx = activeDay.exercises.findIndex(e => e.id === id);

                    if (idx > -1) {
                        activeDay.exercises.splice(idx, 1);
                    } else if (ex) {
                        activeDay.exercises.push({
                            id: ex.id,
                            name: ex.name,
                            muscleGroup: ex.muscleGroup,
                            series: ex.series || 3,
                            repetitions: ex.repetitions || 12,
                            videoLink: ex.videoLink
                        });
                    }
                    renderList();
                    this.render();
                });
            });
        };

        const muscleOptions = [
            { id: 'todos', name: 'Todos' },
            ...Object.values(MUSCLE_GROUPS)
        ];

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-gray-700 rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden shadow-2xl p-5 text-white">
                <div class="flex items-center justify-between pb-3 border-b border-gray-700">
                    <div>
                        <h3 class="text-base font-black text-monstro-green uppercase">Adicionar ao Treino ${activeDay.letter}</h3>
                        <p class="text-xs text-gray-400">${activeDay.exercises.length} selecionado(s)</p>
                    </div>
                    <button id="close-picker-btn" class="w-8 h-8 rounded-full bg-monstro-black text-gray-300 hover:text-white flex items-center justify-center">
                        ✕
                    </button>
                </div>

                <!-- Campo de Busca -->
                <div class="mt-3">
                    <input 
                        type="text" 
                        id="picker-search-input" 
                        placeholder="Buscar por nome ou músculo..." 
                        class="w-full p-2.5 rounded-xl bg-monstro-black border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-monstro-green"
                    >
                </div>

                <!-- Filtros de Músculo em Scroll Horizontal -->
                <div class="flex items-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar text-xs">
                    ${muscleOptions.map(m => `
                        <button 
                            class="picker-muscle-filter px-3 py-1 rounded-full whitespace-nowrap font-bold transition-all ${
                                selectedMuscleFilter === m.id 
                                    ? 'bg-monstro-purple text-white shadow-sm' 
                                    : 'bg-monstro-black text-gray-400 hover:text-white border border-gray-800'
                            }"
                            data-muscle="${m.id}"
                        >
                            ${m.name}
                        </button>
                    `).join('')}
                </div>

                <!-- Lista com Scroll -->
                <div class="overflow-y-auto flex-1 pr-1 space-y-2 mt-1" id="picker-exercises-list">
                </div>

                <!-- Botão de Concluir Seleção -->
                <div class="pt-3 border-t border-gray-800 mt-2">
                    <button id="done-picker-btn" class="w-full py-3 bg-monstro-green hover:bg-green-400 text-monstro-black font-black uppercase text-xs rounded-xl tracking-wider">
                        Pronto (${activeDay.exercises.length} no Treino ${activeDay.letter})
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => {
            modal.remove();
            this.render();
        };

        modal.querySelector('#close-picker-btn').addEventListener('click', close);
        modal.querySelector('#done-picker-btn').addEventListener('click', close);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });

        // Input de Busca
        modal.querySelector('#picker-search-input').addEventListener('input', (e) => {
            searchQuery = e.target.value.trim();
            renderList();
        });

        // Filtro de Músculo
        modal.querySelectorAll('.picker-muscle-filter').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedMuscleFilter = btn.getAttribute('data-muscle');
                modal.querySelectorAll('.picker-muscle-filter').forEach(b => {
                    const isSelected = b.getAttribute('data-muscle') === selectedMuscleFilter;
                    b.className = `picker-muscle-filter px-3 py-1 rounded-full whitespace-nowrap font-bold transition-all ${
                        isSelected 
                            ? 'bg-monstro-purple text-white shadow-sm' 
                            : 'bg-monstro-black text-gray-400 hover:text-white border border-gray-800'
                    }`;
                });
                renderList();
            });
        });

        renderList();
    }
}
