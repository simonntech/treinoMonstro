import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, currentClient, loginApi, registerApi, setApiToken } from '../database/api';
import type { Client, RegisterClientInput } from '../types/client';

const SESSION = '@treinoMonstro:apiToken';
const REMEMBER = '@treinoMonstro:rememberedEmail';
export interface RememberedCredentials { identificador: string; senha: string; lembrar: boolean }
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
  const [rememberedCredentials, setRemembered] = useState<RememberedCredentials | null>(null);
  useEffect(() => {
    void (async () => {
      try {
        const [token, email] = await Promise.all([AsyncStorage.getItem(SESSION), AsyncStorage.getItem(REMEMBER)]);
        if (email) setRemembered({ identificador: email, senha: '', lembrar: true });
        if (token) {
          setApiToken(token);
          setClient(await currentClient());
        }
      } catch {
        setApiToken('');
        await AsyncStorage.removeItem(SESSION);
      } finally { setIsLoading(false); }
    })();
  }, []);
  async function establish(token: string, email: string, remember: boolean) {
    try {
      const profile = await currentClient();
      await AsyncStorage.setItem(SESSION, token);
      if (remember) {
        await AsyncStorage.setItem(REMEMBER, email.trim());
        setRemembered({ identificador: email.trim(), senha: '', lembrar: true });
      } else {
        await AsyncStorage.removeItem(REMEMBER);
        setRemembered(null);
      }
      setClient(profile);
    } catch (error) { setApiToken(''); throw error; }
  }
  async function login(email: string, password: string, remember: boolean) {
    await establish(await loginApi(email.trim(), password), email, remember);
  }
  async function register(input: RegisterClientInput, remember = true) {
    await establish(await registerApi(input), input.email, remember);
  }
  async function logout() {
    try { await api('/auth/logout', 'POST'); } finally {
      setApiToken('');
      await AsyncStorage.removeItem(SESSION);
      setClient(null);
    }
  }
  async function refreshClient() { setClient(await currentClient()); }
  return <AuthContext.Provider value={{ client, isLoading, rememberedCredentials, login, register, logout, refreshClient }}>{children}</AuthContext.Provider>;
};
export function useAuth() { return useContext(AuthContext); }
