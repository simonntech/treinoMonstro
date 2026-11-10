import { StorageService } from '../services/storageService.js';
import { ConfirmModal } from './confirmModal.js';

/**
 * SettingsModal - Gerencia preferências, edição do nome e limpeza dos dados
 */
export class SettingsModal {
    static open(onStateChange = () => {}) {
        const existing = document.getElementById('monstro-settings-modal');
        if (existing) existing.remove();

        const currentName = StorageService.getUserName() || 'Monstro';
        const currentPlan = StorageService.getWorkoutPlan();
        const historyCount = StorageService.getHistory().length;

        const modal = document.createElement('div');
        modal.id = 'monstro-settings-modal';
        modal.className = 'fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn';

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-gray-700 rounded-t-3xl sm:rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl p-6 text-white">
                <div class="flex items-center justify-between pb-4 border-b border-gray-700">
                    <div class="flex items-center gap-2">
                        <span class="text-2xl">⚙️</span>
                        <h2 class="text-xl font-bold text-monstro-green">Configurações & Dados</h2>
                    </div>
                    <button id="settings-close-btn" class="w-8 h-8 rounded-full bg-monstro-black text-gray-300 hover:text-white flex items-center justify-center">
                        ✕
                    </button>
                </div>

                <div class="py-4 space-y-5">
                    <!-- Seção Perfil -->
                    <div class="bg-monstro-black/60 p-4 rounded-xl border border-gray-800">
                        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Identificação</span>
                        <div class="flex items-center justify-between mt-2">
                            <div>
                                <p class="text-xs text-gray-400">Nome cadastrado:</p>
                                <p class="text-lg font-bold text-monstro-green">${currentName}</p>
                            </div>
                            <button id="btn-edit-name" class="py-1.5 px-3 bg-monstro-purple hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition-colors">
                                Alterar
                            </button>
                        </div>
                    </div>

                    <!-- Seção Treino Ativo -->
                    <div class="bg-monstro-black/60 p-4 rounded-xl border border-gray-800">
                        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Plano de Treino</span>
                        <div class="mt-2">
                            ${currentPlan ? `
                                <p class="text-base font-bold text-white">${currentPlan.name}</p>
                                <p class="text-xs text-gray-400 mt-0.5">
                                    Divisão ${currentPlan.type || 'Custom'} • ${currentPlan.days ? currentPlan.days.length : 0} divisões de treino
                                </p>
                                <button id="btn-clear-plan" class="w-full mt-3 py-2 px-3 bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-300 border border-yellow-600/50 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                                    <span>🔄</span> Limpar / Trocar Plano de Treino
                                </button>
                            ` : `
                                <p class="text-sm text-gray-400">Nenhum plano configurado no momento.</p>
                            `}
                        </div>
                    </div>

                    <!-- Seção Histórico -->
                    <div class="bg-monstro-black/60 p-4 rounded-xl border border-gray-800">
                        <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Histórico de Treinos</span>
                        <div class="flex items-center justify-between mt-2">
                            <p class="text-sm text-gray-300">${historyCount} treino(s) registrado(s)</p>
                            ${historyCount > 0 ? `
                                <button id="btn-clear-history" class="py-1 px-3 text-red-400 hover:text-red-300 hover:bg-red-950/40 text-xs font-bold rounded-lg transition-colors">
                                    Limpar Histórico
                                </button>
                            ` : ''}
                        </div>
                    </div>

                    <!-- Zona de Perigo / Reset Total -->
                    <div class="pt-2 border-t border-gray-800">
                        <button id="btn-reset-all" class="w-full py-3 px-4 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/40 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2">
                            <span>🗑️</span> Resetar Todos os Dados (Padrão de Fábrica)
                        </button>
                        <p class="text-[11px] text-gray-500 text-center mt-2">
                            Remove nome, planos de treino, sessões em andamento e histórico salvos neste aparelho.
                        </p>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => modal.remove();

        modal.querySelector('#settings-close-btn').addEventListener('click', close);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });

        // Evento: Editar Nome
        modal.querySelector('#btn-edit-name').addEventListener('click', () => {
            ConfirmModal.prompt({
                title: 'Alterar Nome',
                message: 'Como quer ser chamado(a), Monstro?',
                defaultValue: currentName,
                confirmText: 'Salvar',
                onConfirm: (newName) => {
                    StorageService.setUserName(newName);
                    close();
                    onStateChange();
                }
            });
        });

        // Evento: Limpar Plano de Treino
        const btnClearPlan = modal.querySelector('#btn-clear-plan');
        if (btnClearPlan) {
            btnClearPlan.addEventListener('click', () => {
                ConfirmModal.show({
                    title: 'Limpar Treino Atual?',
                    message: 'Você poderá escolher o treino pré-definido ABC ou criar um novo treino do zero.',
                    confirmText: 'Sim, Limpar Treino',
                    isDanger: true,
                    onConfirm: () => {
                        StorageService.clearWorkoutPlan();
                        close();
                        onStateChange();
                    }
                });
            });
        }

        // Evento: Limpar Histórico
        const btnClearHistory = modal.querySelector('#btn-clear-history');
        if (btnClearHistory) {
            btnClearHistory.addEventListener('click', () => {
                ConfirmModal.show({
                    title: 'Limpar Histórico?',
                    message: 'Todos os registros de treinos finalizados neste aparelho serão apagados.',
                    confirmText: 'Sim, Apagar Histórico',
                    isDanger: true,
                    onConfirm: () => {
                        StorageService.clearHistory();
                        close();
                        onStateChange();
                    }
                });
            });
        }

        // Evento: Reset Total
        modal.querySelector('#btn-reset-all').addEventListener('click', () => {
            ConfirmModal.show({
                title: 'Resetar Tudo?',
                message: 'Esta ação irá apagar seu nome, seu plano de treino, treinos em andamento e todo o histórico deste dispositivo. O app voltará ao início.',
                confirmText: 'Resetar Tudo',
                isDanger: true,
                onConfirm: () => {
                    StorageService.resetAll();
                    close();
                    onStateChange();
                }
            });
        });
    }
}
