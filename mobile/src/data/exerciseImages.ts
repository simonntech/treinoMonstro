import type { ImageSourcePropType } from 'react-native';
import type { Sexo } from '../types/client';
import { remoteExerciseImage } from './remoteExercises';
export const LOGO_IMAGE: ImageSourcePropType = require('../../assets/logo_treino_monstro.png');
export function getExerciseImage(id: string, sexo: Sexo): ImageSourcePropType | null {
  return remoteExerciseImage(id, sexo === 'Feminino');
}
