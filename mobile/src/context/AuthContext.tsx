import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  authenticateClient,
  createClient,
  getClientById,
  initDatabase,
} from '../database/db';
import { Client, RegisterClientInput } from '../types/client';

const REMEMBER_KEY = '@treinoMonstro:rememberedCredentials';
const SESSION_KEY = '@treinoMonstro:activeClientId';

export interface RememberedCredentials {
  identificador: string;
  senha: string;
  lembrar: boolean;
}

interface AuthContextData {
  client: Client | null;
  isLoading: boolean;
  rememberedCredentials: RememberedCredentials | null;
  login: (identificador: string, senha: string, lembrarSenha: boolean) => Promise<void>;
  register: (input: RegisterClientInput, lembrarSenha?: boolean) => Promise<void>;
  logout: () => Promise<void>;
  refreshClient: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [rememberedCredentials, setRememberedCredentials] =
    useState<RememberedCredentials | null>(null);

  useEffect(() => {
    async function bootstrap() {
      try {
        await initDatabase();

        const [savedCredsRaw, savedClientIdRaw] = await Promise.all([
          AsyncStorage.getItem(REMEMBER_KEY),
          AsyncStorage.getItem(SESSION_KEY),
        ]);

        if (savedCredsRaw) {
          const parsed = JSON.parse(savedCredsRaw) as RememberedCredentials;
          if (parsed.lembrar) {
            setRememberedCredentials(parsed);
          }
        }

        if (savedClientIdRaw) {
          const id = Number(savedClientIdRaw);
          if (!Number.isNaN(id)) {
            const found = await getClientById(id);
            if (found) {
              setClient(found);
            }
          }
        }
      } catch (error) {
        console.error('Erro ao inicializar AuthContext:', error);
      } finally {
        setIsLoading(false);
      }
    }

    bootstrap();
  }, []);

  async function saveRemembered(identificador: string, senha: string, lembrar: boolean) {
    if (lembrar) {
      const payload: RememberedCredentials = {
        identificador: identificador.trim(),
        senha,
        lembrar: true,
      };
      await AsyncStorage.setItem(REMEMBER_KEY, JSON.stringify(payload));
      setRememberedCredentials(payload);
    } else {
      await AsyncStorage.removeItem(REMEMBER_KEY);
      setRememberedCredentials(null);
    }
  }

  async function login(identificador: string, senha: string, lembrarSenha: boolean) {
    const authenticated = await authenticateClient(identificador, senha);
    if (!authenticated) {
      throw new Error('E-mail/usuário ou senha inválidos.');
    }

    await saveRemembered(identificador, senha, lembrarSenha);
    await AsyncStorage.setItem(SESSION_KEY, String(authenticated.id));
    setClient(authenticated);
  }

  async function register(input: RegisterClientInput, lembrarSenha = true) {
    const created = await createClient(input);
    await saveRemembered(input.email, input.senha, lembrarSenha);
    await AsyncStorage.setItem(SESSION_KEY, String(created.id));
    setClient(created);
  }

  async function logout() {
    await AsyncStorage.removeItem(SESSION_KEY);
    setClient(null);
  }

  async function refreshClient() {
    if (!client) return;
    const updated = await getClientById(client.id);
    if (updated) {
      setClient(updated);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        client,
        isLoading,
        rememberedCredentials,
        login,
        register,
        logout,
        refreshClient,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextData {
  return useContext(AuthContext);
}
