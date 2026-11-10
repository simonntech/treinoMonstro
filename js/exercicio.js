import { exercisesDB } from './data/exercisesDB.js';

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const exerciseId = params.get('id');

    if (!exerciseId) {
        window.location.href = 'index.html';
        return;
    }

    const exercicio = exercisesDB.find(ex => ex.id === exerciseId);

    if (!exercicio) {
        document.getElementById('ex-nome').textContent = "Exercício não encontrado!";
        document.getElementById('ex-grupo').textContent = "O exercício informado não está registrado no catálogo.";
        return;
    }

    // Preenche dados
    document.getElementById('ex-nome').textContent = exercicio.name;
    document.getElementById('ex-grupo').textContent = exercicio.description;
    document.getElementById('ex-series').textContent = `${exercicio.series || 3} séries`;
    document.getElementById('ex-reps').textContent = `${exercicio.repetitions || 12} reps`;

    const videoContainer = document.getElementById('video-container');

    if (exercicio.videoLink) {
        const thumbUrl = `https://img.youtube.com/vi/${exercicio.videoLink}/hqdefault.jpg`;

        videoContainer.innerHTML = `
            <div class="relative w-full h-full cursor-pointer group" id="play-video">
                <img src="${thumbUrl}" alt="Miniatura do exercício ${exercicio.name}" class="w-full h-full object-cover">
                <div class="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                    <div class="w-16 h-16 bg-monstro-purple hover:bg-purple-700 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg transform group-hover:scale-110 transition-transform">
                        ▶
                    </div>
                </div>
            </div>
        `;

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
        videoContainer.innerHTML = `<p class="text-gray-500 text-sm">Nenhum vídeo cadastrado.</p>`;
    }
});
