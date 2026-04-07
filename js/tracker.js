// js/tracker.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('exercicios-treino');
    const btnFinalizar = document.getElementById('btn-finalizar');

    // 1. Carregar o treino do localStorage
    const treinoJSON = localStorage.getItem('monstro-treino-atual');
    
    // Se não houver treino ativo, volta para a página inicial
    if (!treinoJSON) {
        window.location.href = 'index.html';
        return;
    }

    const treinoAtual = JSON.parse(treinoJSON);

    // 2. Renderizar os exercícios
    treinoAtual.exercicios.forEach((exercicio, indexExercicio) => {
        const card = document.createElement('div');
        card.className = "bg-monstro-gray p-4 rounded-lg border border-gray-700";
        
        // Cabeçalho do cartão
        let htmlContent = `
            <div class="flex justify-between items-end mb-4">
                <div>
                    <h3 class="font-bold text-lg text-monstro-green">${exercicio.name}</h3>
                    <p class="text-sm text-gray-400">Meta: ${exercicio.defaultSets} séries de ${exercicio.defaultReps} reps</p>
                </div>
            </div>
            <div class="flex gap-3 flex-wrap" id="sets-${indexExercicio}">
            
        `;

        // 3. Gerar os botões para as séries (sets)
        for (let i = 0; i < exercicio.defaultSets; i++) {
            // Criamos botões redondos para marcar cada série concluída
            htmlContent += `
                <button class="set-btn w-10 h-10 rounded-full border-2 border-monstro-purple text-gray-400 font-bold flex items-center justify-center transition-colors hover:bg-gray-800" data-set="${i}">
                    ${i + 1}
                </button>
            `;
        }

        htmlContent += `</div>`;
        card.innerHTML = htmlContent;
        container.appendChild(card);

        // 4. Adicionar eventos de clique às séries deste exercício
        const setButtons = card.querySelectorAll('.set-btn');
        setButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Alterna visualmente entre concluído e não concluído
                this.classList.toggle('bg-monstro-green');
                this.classList.toggle('border-monstro-green');
                this.classList.toggle('text-monstro-black');
                this.classList.toggle('border-monstro-purple');
                this.classList.toggle('text-gray-400');
            });
        });
    });

    // 5. Lógica para Finalizar o Treino
    btnFinalizar.addEventListener('click', () => {
        const confirmar = confirm("Tem a certeza que deseja finalizar este treino, Monstro?");
        
        if (confirmar) {
            // Opcional: Adicionar ao histórico de treinos
            const historicoJSON = localStorage.getItem('monstro-historico') || '[]';
            const historico = JSON.parse(historicoJSON);
            
            // Adiciona uma data de fim
            treinoAtual.dataFim = new Date().toISOString();
            historico.push(treinoAtual);
            
            // Guarda o histórico atualizado
            localStorage.setItem('monstro-historico', JSON.stringify(historico));
            
            // Limpa o treino atual para permitir iniciar um novo no futuro
            localStorage.removeItem('monstro-treino-atual');
            
            // Volta para a página inicial
            alert("Treino concluído com sucesso! Bom descanso.");
            window.location.href = 'index.html';
        }
    });
});