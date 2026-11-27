import { exercisesDB } from './data/exercisesDB.js';
import { ExerciseAnimation } from './components/exerciseAnimation.js';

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
    videoContainer.innerHTML = ExerciseAnimation.render(exercicio);
});
