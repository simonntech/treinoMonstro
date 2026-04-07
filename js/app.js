// Aguarda o documento HTML carregar completamente
document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app');

    // Função principal que decide o que mostrar
    function render() {
        const nomeUsuario = localStorage.getItem('monstro-nome');
        const treinoAtual = localStorage.getItem('monstro-treino-atual');

        if (!nomeUsuario) {
            renderBoasVindas();
        } else {
            renderDashboard(nomeUsuario, !!treinoAtual);
        }
    }

    // Tela 1: Pede o nome
    function renderBoasVindas() {
        appContainer.innerHTML = `
            <div class="flex flex-col items-center">
                <h1 class="text-3xl font-bold mb-6 text-center text-monstro-green">Bem-vindo(a) Monstro(a)!</h1>
                <p class="mb-4 text-center text-gray-300">Como você quer ser chamado(a)?</p>
                
                <form id="form-nome" class="w-full flex flex-col gap-4">
                    <input type="text" id="input-nome" placeholder="Digite seu nome..." required
                        class="p-3 rounded bg-monstro-gray border border-monstro-purple text-white focus:outline-none focus:ring-2 focus:ring-monstro-green">
                    <button type="submit" class="w-full bg-monstro-purple hover:bg-purple-700 text-white font-bold py-3 px-4 rounded uppercase">
                        Começar
                    </button>
                </form>
            </div>
        `;

        // Adiciona o evento de submit no formulário recém-criado
        document.getElementById('form-nome').addEventListener('submit', (e) => {
            e.preventDefault(); // Evita recarregar a página
            const nome = document.getElementById('input-nome').value.trim();
            
            if (nome) {
                localStorage.setItem('monstro-nome', nome);
                render(); // Chama o render novamente para atualizar a tela
            }
        });
    }

    // Tela 2: Dashboard inicial
    function renderDashboard(nomeUsuario, temTreino) {
        appContainer.innerHTML = `
            <div class="flex flex-col items-center">
                <h1 class="text-2xl font-bold mb-8 text-center">
                    E aí, <span class="text-monstro-green">${nomeUsuario}</span>!? Pronto para o monstro sair da jaula?
                </h1>
                
                <div id="botoes-container" class="w-full flex flex-col gap-4">
                    </div>
            </div>
        `;

        const botoesContainer = document.getElementById('botoes-container');

        if (temTreino) {
            botoesContainer.innerHTML = `
                <button id="btn-continuar" class="w-full bg-monstro-green hover:bg-green-400 text-monstro-black font-bold py-4 px-4 rounded-lg text-lg uppercase shadow-lg shadow-monstro-green/20">
                    Meu Treino (Continuar)
                </button>
            `;
            // Redireciona para a página de execução usando navegação nativa do navegador
            document.getElementById('btn-continuar').addEventListener('click', () => {
                window.location.href = 'tracker.html';
            });
        } else {
            botoesContainer.innerHTML = `
                <button id="btn-novo" class="w-full bg-monstro-purple hover:bg-purple-700 text-white font-bold py-4 px-4 rounded-lg text-lg uppercase shadow-lg shadow-monstro-purple/20">
                    Novo Treino
                </button>
            `;
            // Redireciona para a página de criação
            document.getElementById('btn-novo').addEventListener('click', () => {
                window.location.href = 'novo-treino.html';
            });
        }
    }

    // Inicia a aplicação verificando a tela correta
    render();
});