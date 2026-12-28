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
  mustChangePassword: boolean;
  rememberedCredentials: RememberedCredentials | null;
  login: (identificador: string, senha: string, lembrarSenha: boolean) => Promise<void>;
  register: (input: RegisterClientInput, lembrarSenha?: boolean, role?: 'free' | 'premium' | 'instructor') => Promise<void>;
  changeInitialPassword: (password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshClient: () => Promise<void>;
}
const AuthContext = createContext<AuthContextData>({} as AuthContextData);
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [client, setClient] = useState<Client | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [rememberedCredentials, setRemembered] = useState<RememberedCredentials | null>(null);
  async function restoreProfile() {
    const { user } = await api<{ user: { mustChangePassword?: boolean } }>('/auth/me');
    setMustChangePassword(Boolean(user.mustChangePassword));
    if (!user.mustChangePassword) setClient(await currentClient());
  }
  useEffect(() => {
    void (async () => {
      try {
        const [token, email] = await Promise.all([AsyncStorage.getItem(SESSION), AsyncStorage.getItem(REMEMBER)]);
        if (email) setRemembered({ identificador: email, senha: '', lembrar: true });
        if (token) { setApiToken(token); await restoreProfile(); }
      } catch {
        setApiToken('');
        await AsyncStorage.removeItem(SESSION);
      } finally { setIsLoading(false); }
    })();
  }, []);
  async function establish(token: string, email: string, remember: boolean) {
    try {
      await restoreProfile();
      await AsyncStorage.setItem(SESSION, token);
      if (remember) {
        await AsyncStorage.setItem(REMEMBER, email.trim());
        setRemembered({ identificador: email.trim(), senha: '', lembrar: true });
      } else {
        await AsyncStorage.removeItem(REMEMBER);
        setRemembered(null);
      }
    } catch (error) { setApiToken(''); throw error; }
  }
  async function login(email: string, password: string, remember: boolean) {
    await establish(await loginApi(email.trim(), password), email, remember);
  }
  async function register(input: RegisterClientInput, remember = true, role: 'free' | 'premium' | 'instructor' = 'free') {
    await establish(await registerApi(input, role), input.email, remember);
  }
  async function changeInitialPassword(password: string) {
    const result = await api<{ token: string }>('/auth/change-initial-password', 'POST', { password });
    setApiToken(result.token);
    await AsyncStorage.setItem(SESSION, result.token);
    await restoreProfile();
  }
  async function logout() {
    try { await api('/auth/logout', 'POST'); } finally {
      setApiToken('');
      await AsyncStorage.removeItem(SESSION);
      setClient(null);
      setMustChangePassword(false);
    }
  }
  async function refreshClient() { setClient(await currentClient()); }
  return <AuthContext.Provider value={{ client, isLoading, mustChangePassword, rememberedCredentials, login, register, changeInitialPassword, logout, refreshClient }}>{children}</AuthContext.Provider>;
};
export function useAuth() { return useContext(AuthContext); }
