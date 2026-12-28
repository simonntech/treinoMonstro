import { extraMaleImages, extraFemaleImages } from './extraExercises';
import { ImageSourcePropType } from 'react-native';
import { Sexo } from '../types/client';

export const LOGO_IMAGE: ImageSourcePropType = require('../../assets/logo_treino_monstro.png');

export const EXERCISE_IMAGES: Record<string, ImageSourcePropType> = {
  'crossover': require('../../assets/exercises/cross-over.jpg'),
  'supino-reto': require('../../assets/exercises/supino-reto.jpg'),
  'supino-inclinado': require('../../assets/exercises/supino-inclinado.jpg'),
  'supino-inclinado-halteres': require('../../assets/exercises/supino-inclinado-halter.jpg'),
  'crucifixo-halteres': require('../../assets/exercises/crucifixo-halter.jpg'),
  'puxada-frontal': require('../../assets/exercises/puxada-frontal.jpg'),
  'remada-curvada': require('../../assets/exercises/remada-curvada.jpg'),
  'remada-baixa': require('../../assets/exercises/remada-baixa.jpg'),
  'barra-fixa': require('../../assets/exercises/barra-fixa.jpg'),
  'pulldown-corda': require('../../assets/exercises/pulldown-corda.jpg'),
  'desenvolvimento-ombro': require('../../assets/exercises/desenvolvimento-ombro.jpg'),
  'elevacao-lateral': require('../../assets/exercises/elevacao-lateral.jpg'),
  'rosca-direta': require('../../assets/exercises/rosca-direta.jpg'),
  'rosca-martelo': require('../../assets/exercises/rosca-martelo.jpg'),
  'triceps-polia': require('../../assets/exercises/triceps-polia.jpg'),
  'triceps-corda': require('../../assets/exercises/triceps-corda.jpg'),
  'agachamento-livre': require('../../assets/exercises/agachamento-livre.jpg'),
  'leg-press': require('../../assets/exercises/leg-press.jpg'),
  stiff: require('../../assets/exercises/stiff.jpg'),
  'elevacao-pelvica': require('../../assets/exercises/elevacao-pelvica.jpg'),
  prancha: require('../../assets/exercises/prancha.jpg'),
  'abdominal-tradicional': require('../../assets/exercises/abdominal-tradicional.jpg'),
};

const FEMALE_EXERCISE_IMAGES: Record<string, ImageSourcePropType> = {
  'crossover': require('../../assets/exercises/cross-over-f.jpeg'),
  'supino-reto': require('../../assets/exercises/supino-reto-f.jpeg'),
  'supino-inclinado': require('../../assets/exercises/supino-inclinado-f.jpeg'),
  'supino-inclinado-halteres': require('../../assets/exercises/supino-inclinado-halter-f.jpeg'),
  'crucifixo-halteres': require('../../assets/exercises/crucifixo-halter-f.jpeg'),
  'puxada-frontal': require('../../assets/exercises/puxada-frontal-f.jpeg'),
  'remada-curvada': require('../../assets/exercises/remada-curvada-f.jpeg'),
  'remada-baixa': require('../../assets/exercises/remada-baixa-f.jpeg'),
  'barra-fixa': require('../../assets/exercises/barra-fixa-f.jpeg'),
  'pulldown-corda': require('../../assets/exercises/pulldown-corda-f.jpeg'),
  'desenvolvimento-ombro': require('../../assets/exercises/desenvolvimento-ombro-f.jpeg'),
  'elevacao-lateral': require('../../assets/exercises/elevacao-lateral-f.jpeg'),
  'rosca-direta': require('../../assets/exercises/rosca-direta-f.jpeg'),
  'rosca-martelo': require('../../assets/exercises/rosca-martelo-f.jpeg'),
  'triceps-polia': require('../../assets/exercises/triceps-polia-f.jpeg'),
  'triceps-corda': require('../../assets/exercises/triceps-corda-f.jpeg'),
  'agachamento-livre': require('../../assets/exercises/agachamento-livre-f.jpeg'),
  'leg-press': require('../../assets/exercises/leg-press-f.jpeg'),
  stiff: require('../../assets/exercises/stiff-f.jpeg'),
  'elevacao-pelvica': require('../../assets/exercises/elevacao-pelvica-f.jpeg'),
  prancha: require('../../assets/exercises/prancha-f.jpeg'),
  'abdominal-tradicional': require('../../assets/exercises/abdominal-tradicional-f.jpeg'),
};

Object.assign(EXERCISE_IMAGES, extraMaleImages);
Object.assign(FEMALE_EXERCISE_IMAGES, extraFemaleImages);

const NEUTRAL_EXERCISE_IMAGES: Record<string, ImageSourcePropType> = {};

export function getExerciseImage(id: string, sexo: Sexo): ImageSourcePropType | null {
  if (sexo === 'Feminino') {
    return FEMALE_EXERCISE_IMAGES[id] || EXERCISE_IMAGES[id] || null;
  }
  if (sexo === 'Outro') {
    if (!NEUTRAL_EXERCISE_IMAGES[id]) {
      const options = [EXERCISE_IMAGES[id], FEMALE_EXERCISE_IMAGES[id]].filter(Boolean) as ImageSourcePropType[];
      if (options.length === 0) return null;
      NEUTRAL_EXERCISE_IMAGES[id] = options[Math.floor(Math.random() * options.length)];
    }
    return NEUTRAL_EXERCISE_IMAGES[id];
  }
  return EXERCISE_IMAGES[id] || null;
}
