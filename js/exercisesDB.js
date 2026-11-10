/**
 * Re-export para compatibilidade com qualquer código legado que referencie js/exercisesDB.js
 */
import { exercisesDB, MUSCLE_GROUPS } from './data/exercisesDB.js';

if (typeof window !== 'undefined') {
    window.exercisesDB = exercisesDB;
    window.MUSCLE_GROUPS = MUSCLE_GROUPS;
}

export { exercisesDB, MUSCLE_GROUPS };
