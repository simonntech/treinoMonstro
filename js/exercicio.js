// js/exercicio.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Pega os parâmetros da URL (ex: ?id=peito-1)
    const parametros = new URLSearchParams(window.location.search);
    const exercicioId = parametros.get('id');

    // 2. Se não tiver ID na URL, devolve o usuário para a home
    if (!exercicioId) {
        window.location.href = 'index.html';
        return;
    }

    // 3. Busca o exercício no db.js
    const exercicio = exercisesDB.find(ex => ex.id === exercicioId);

    if (!exercicio) {
        document.getElementById('ex-nome').textContent = "Exercício não encontrado!";
        return;
    }

    // 4. Preenche os dados na tela
    document.getElementById('ex-nome').textContent = exercicio.name;
    document.getElementById('ex-grupo').textContent = exercicio.description;
    document.getElementById('ex-series').querySelector('span').textContent = exercicio.series;
    document.getElementById('ex-reps').querySelector('span').textContent = exercicio.repetitions;

    // 5. Adiciona o vídeo do YouTube (se existir)
    const videoContainer = document.getElementById('video-container');
    
    if (exercicio.videoLink) {
        // Link oficial que o Youtube gera para a miniatura do vídeo
        const thumbUrl = `https://img.youtube.com/vi/${exercicio.videoLink}/hqdefault.jpg`;
        
        // Colocamos a imagem estática com um botão "Play" por cima
        videoContainer.innerHTML = `
            <div class="relative w-full h-full cursor-pointer group" id="play-video">
                <img src="${thumbUrl}" alt="Miniatura do exercício" class="w-full h-full object-cover">
                <div class="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                    <div class="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-3xl font-bold opacity-90 group-hover:opacity-100">
                        ▶
                    </div>
                </div>
            </div>
        `;

        // Quando o utilizador clica na imagem, substituímos a imagem pelo Iframe real do YouTube
        document.getElementById('play-video').addEventListener('click', function() {
            videoContainer.innerHTML = `
                <iframe 
                    class="w-full h-full" 
                    src="https://www.youtube.com/embed/${exercicio.videoLink}?autoplay=1&modestbranding=1&rel=0" 
                    title="Vídeo do exercício ${exercicio.name}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            `;
        });
    } else {
        videoContainer.innerHTML = `<p class="text-gray-500">Nenhum vídeo disponível.</p>`;
    }
});