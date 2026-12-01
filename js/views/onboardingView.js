import { StorageService } from '../services/storageService.js';

/**
 * OnboardingView - Pede o nome do usuário no primeiro acesso
 */
export class OnboardingView {
    constructor(container, onComplete) {
        this.container = container;
        this.onComplete = onComplete;
    }

    render() {
        this.container.innerHTML = `
            <div class="flex flex-col items-center text-center animate-fadeIn py-6">
                
                <h1 class="text-3xl font-black mb-2 text-monstro-green uppercase tracking-tight">Bem-vindo(a) Monstro(a)!</h1>
                <p class="mb-6 text-gray-300 text-sm max-w-xs leading-relaxed">
                    Organize suas divisões de treino, registre suas repetições e atinja seu limite. Tudo isso sem precisar criar cadastro ou se registrar, e de forma gratuita!
                </p>
                <p class="mb-6 text-green-300 text-sm max-w-xs leading-relaxed">
                    Lembrando que o Treino Monstro é apenas uma ferramenta de apoio, e não substitui a orientação de um profissional de educação física ou saúde. Sempre consulte um especialista antes de iniciar qualquer programa de treino.
                </p>
                <p class="mb-6 text-gray-300">Como você quer ser chamado(a)?</p>
                
                <form id="form-onboarding" class="w-full flex flex-col gap-4">
                    <div class="relative">
                        <input 
                            type="text" 
                            id="input-nome" 
                            placeholder="Digite seu nome ou apelido..." 
                            required
                            autocomplete="off"
                            class="w-full p-4 rounded-xl bg-monstro-gray border-2 border-monstro-purple/60 text-white font-bold placeholder-gray-500 focus:outline-none focus:border-monstro-green focus:ring-2 focus:ring-monstro-green/30 transition-all text-center text-lg"
                        >
                    </div>
                    <button 
                        type="submit" 
                        class="w-full bg-monstro-purple hover:bg-purple-700 text-white font-black py-4 px-6 rounded-xl uppercase tracking-wider text-base shadow-lg shadow-monstro-purple/30 active:scale-[0.98] transition-all"
                    >
                        Comece agora!
                    </button>
                </form>
            </div>
        `;

        const form = this.container.querySelector('#form-onboarding');
        const input = this.container.querySelector('#input-nome');
        input.focus();

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = input.value.trim();
            if (name) {
                StorageService.setUserName(name);
                this.onComplete();
            }
        });
    }
}
