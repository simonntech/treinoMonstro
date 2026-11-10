/**
 * Componente de Modal para Exibição de Vídeo do Exercício
 */
export class VideoModal {
    static open(exercise) {
        // Remove modal anterior se houver
        const existing = document.getElementById('monstro-video-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'monstro-video-modal';
        modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn';

        const embedUrl = exercise.videoLink 
            ? `https://www.youtube.com/embed/${exercise.videoLink}?autoplay=1&rel=0&modestbranding=1`
            : null;

        modal.innerHTML = `
            <div class="bg-monstro-gray border border-monstro-purple/50 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transform transition-all">
                <div class="p-4 flex items-center justify-between border-b border-gray-700">
                    <div class="pr-2">
                        <span class="text-xs uppercase font-bold text-monstro-green tracking-wider">Demonstração</span>
                        <h3 class="text-lg font-bold text-white leading-tight">${exercise.name}</h3>
                    </div>
                    <button id="modal-close-btn" class="w-9 h-9 flex items-center justify-center rounded-full bg-monstro-black text-gray-300 hover:text-white hover:bg-monstro-purple transition-colors" aria-label="Fechar">
                        ✕
                    </button>
                </div>

                <div class="w-full aspect-video bg-black flex items-center justify-center">
                    ${embedUrl ? `
                        <iframe 
                            class="w-full h-full" 
                            src="${embedUrl}" 
                            title="Vídeo de ${exercise.name}" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen>
                        </iframe>
                    ` : `
                        <p class="text-gray-400 text-sm">Nenhum vídeo disponível para este exercício.</p>
                    `}
                </div>

                <div class="p-4 bg-monstro-black/50 space-y-2">
                    <p class="text-sm text-gray-300">${exercise.description || ''}</p>
                    <div class="flex items-center gap-4 text-xs text-gray-400 pt-2 border-t border-gray-800">
                        <span>🎯 Séries: <strong class="text-monstro-green">${exercise.series || 3}</strong></span>
                        <span>🔁 Reps: <strong class="text-monstro-green">${exercise.repetitions || 12}</strong></span>
                        ${exercise.muscleGroup ? `<span class="uppercase">🏷️ ${exercise.muscleGroup}</span>` : ''}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeModal = () => {
            modal.classList.add('opacity-0');
            setTimeout(() => modal.remove(), 200);
            document.removeEventListener('keydown', handleEsc);
        };

        const handleEsc = (e) => {
            if (e.key === 'Escape') closeModal();
        };

        modal.querySelector('#modal-close-btn').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', handleEsc);
    }
}
