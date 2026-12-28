export type Sexo = 'Masculino' | 'Feminino' | 'Outro';

export type ObjetivoTreino =
  | 'Hipertrofia'
  | 'Emagrecimento'
  | 'Condicionamento'
  | 'Força'
  | 'Saúde e Bem-estar';

export interface Client {
  id: string;
  role?: string;
  instructorId?: string;
  nomeCompleto: string;
  usuario: string;
  email: string;
  sexo: Sexo;
  telefone?: string;
  dataNascimento?: string;
  pesoKg?: number;
  metaPesoKg?: number;
  alturaCm?: number;
  objetivo: ObjetivoTreino;
  createdAt: string;
}

export interface RegisterClientInput {
  nomeCompleto: string;
  usuario: string;
  email: string;
  senha: string;
  sexo: Sexo;
  telefone?: string;
  dataNascimento?: string;
  pesoKg?: number;
  metaPesoKg?: number;
  alturaCm?: number;
  objetivo: ObjetivoTreino;
}

export interface LoginCredentials {
  identificador: string; // e-mail ou nome de usuário
  senha: string;
}

