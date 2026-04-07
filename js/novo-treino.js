document.addEventListener('DOMContentLoaded', () => {
    const listaContainer = document.getElementById('lista-exercicios');
    const btnIniciar = document.getElementById('btn-iniciar');
    let exerciciosSelecionados = [];

    // Renderiza todos os exercícios da nossa "base de dados"
    exercisesDB.forEach(exercicio => {
        const div = document.createElement('div');
        div.className = "bg-monstro-gray p-4 rounded-lg flex justify-between items-center border border-transparent cursor-pointer transition-colors";
        div.innerHTML = `
            <div>
                <h3 class="font-bold text-lg">${exercicio.name}</h3>
                <a href="exercicio.html?id=${exercicio.id}" class="btn-info text-monstro-purple hover:text-white transition-colors p-2" aria-label="Ver detalhes">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </a>
                <span class="text-xs text-gray-400">${exercicio.description} • ${exercicio.series}x${exercicio.repetitions}</span>
            </div>
            <div class="w-6 h-6 rounded border-2 border-monstro-purple flex items-center justify-center check-box">
                <span class="text-monstro-green hidden">✔</span>
            </div>
        `;

        // Lógica de seleção
        div.addEventListener('click', () => {
            const index = exerciciosSelecionados.findIndex(e => e.id === exercicio.id);
            const checkBox = div.querySelector('.check-box span');

            if (index > -1) {
                // Remove da lista
                exerciciosSelecionados.splice(index, 1);
                div.classList.remove('border-monstro-green');
                checkBox.classList.add('hidden');
            } else {
                // Adiciona à lista criando um objeto de "exercício de treino"
                exerciciosSelecionados.push({
                    ...exercicio,
                    setsCompleted: 0 // Para controlar durante o treino
                });
                div.classList.add('border-monstro-green');
                checkBox.classList.remove('hidden');
            }
        });

        listaContainer.appendChild(div);
    });

    // Iniciar o Treino
    btnIniciar.addEventListener('click', () => {
        if (exerciciosSelecionados.length === 0) {
            alert('Selecione pelo menos um exercício, Monstro!');
            return;
        }

        const treinoAtual = {
            data: new Date().toISOString(),
            exercicios: exerciciosSelecionados
        };

        // Guarda no localStorage
        localStorage.setItem('monstro-treino-atual', JSON.stringify(treinoAtual));
        
        // Redireciona para o Tracker
        window.location.href = 'tracker.html';
    });
});