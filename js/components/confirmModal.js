/**
 * ConfirmModal - Diálogos amigáveis no tema Treino Monstro
 */
export class ConfirmModal {
    /**
     * Exibe um modal de confirmação (Sim/Não)
     */
    static show({
        title = 'Confirmação',
        message = 'Tem certeza que deseja prosseguir?',
        confirmText = 'Confirmar',
        cancelText = 'Cancelar',
        isDanger = false,
        onConfirm = () => {}
    }) {
        const existing = document.getElementById('monstro-confirm-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'monstro-confirm-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm';

        const confirmButtonColor = isDanger
            ? 'bg-red-600 hover:bg-red-700 text-white'
            : 'bg-monstro-green hover:bg-green-400 text-monstro-black';

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-gray-700 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl p-6 text-center transform transition-all">
                <div class="w-12 h-12 rounded-full ${isDanger ? 'bg-red-900/40 text-red-400' : 'bg-monstro-purple/30 text-monstro-green'} flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    ${isDanger ? '⚠️' : '💪'}
                </div>
                <h3 class="text-xl font-bold text-white mb-2">${title}</h3>
                <p class="text-gray-300 text-sm mb-6 leading-relaxed">${message}</p>
                <div class="flex gap-3">
                    <button id="modal-cancel-btn" class="flex-1 py-3 px-4 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold text-sm transition-colors">
                        ${cancelText}
                    </button>
                    <button id="modal-confirm-btn" class="flex-1 py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wide transition-colors ${confirmButtonColor}">
                        ${confirmText}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const close = () => modal.remove();

        modal.querySelector('#modal-cancel-btn').addEventListener('click', close);
        modal.querySelector('#modal-confirm-btn').addEventListener('click', () => {
            close();
            onConfirm();
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });
    }

    /**
     * Exibe um modal para entrada de texto (ex: alterar nome)
     */
    static prompt({
        title = 'Alterar Nome',
        message = 'Digite seu nome:',
        placeholder = 'Nome do Monstro...',
        defaultValue = '',
        confirmText = 'Salvar',
        onConfirm = () => {}
    }) {
        const existing = document.getElementById('monstro-prompt-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'monstro-prompt-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm';

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-monstro-purple/40 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl p-6 text-center">
                <h3 class="text-xl font-bold text-white mb-2">${title}</h3>
                <p class="text-gray-300 text-sm mb-4">${message}</p>
                <form id="prompt-form" class="space-y-4">
                    <input type="text" id="prompt-input" value="${defaultValue}" placeholder="${placeholder}" required
                        class="w-full p-3.5 rounded-xl bg-monstro-black border border-monstro-purple text-white text-center text-lg font-bold focus:outline-none focus:ring-2 focus:ring-monstro-green">
                    <div class="flex gap-3">
                        <button type="button" id="prompt-cancel-btn" class="flex-1 py-3 px-4 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold text-sm">
                            Cancelar
                        </button>
                        <button type="submit" class="flex-1 py-3 px-4 rounded-xl bg-monstro-purple hover:bg-purple-700 text-white font-bold text-sm uppercase">
                            ${confirmText}
                        </button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);

        const input = modal.querySelector('#prompt-input');
        input.focus();
        input.select();

        const close = () => modal.remove();

        modal.querySelector('#prompt-cancel-btn').addEventListener('click', close);
        modal.querySelector('#prompt-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const val = input.value.trim();
            if (val) {
                close();
                onConfirm(val);
            }
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) close();
        });
    }
}
