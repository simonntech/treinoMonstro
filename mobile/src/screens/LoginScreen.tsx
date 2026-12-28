import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ImageBackground, KeyboardAvoidingView, Linking,
  Platform, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { LOGO_IMAGE } from '../data/exerciseImages';

const BACKGROUND = require('../../assets/login-web.png');
const DEVELOPER_LOGO = require('../../assets/stlogo.png');

interface Props {
  initialShowLoginForm?: boolean;
  onNavigateToRegister: () => void;
}

export const LoginScreen: React.FC<Props> = ({ initialShowLoginForm = false, onNavigateToRegister }) => {
  const { login, rememberedCredentials } = useAuth();
  const [showForm, setShowForm] = useState(initialShowLoginForm);
  const [identifier, setIdentifier] = useState(rememberedCredentials?.identificador ?? '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(rememberedCredentials?.lembrar));
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit() {
    if (!identifier.trim() || !password) {
      Alert.alert('Campos obrigatórios', 'Informe seu e-mail ou usuário e sua senha.');
      return;
    }
    setBusy(true);
    try { await login(identifier, password, remember); }
    catch (error) { Alert.alert('Falha no login', error instanceof Error ? error.message : 'Tente novamente.'); }
    finally { setBusy(false); }
  }

  return (
    <ImageBackground source={BACKGROUND} style={styles.background} resizeMode="cover">
      <View style={styles.scrim} />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.main}>
            <View style={styles.brand}>
              <Image source={LOGO_IMAGE} style={styles.logo} resizeMode="contain" accessibilityLabel="Treino Monstro" />
              <View style={styles.accent} />
              <Text style={styles.heading}>{showForm ? 'Acesse sua conta' : 'Seu próximo treino começa aqui'}</Text>
              <Text style={styles.subtitle}>{showForm ? 'Entre com seus dados para continuar.' : 'Organize seus treinos e acompanhe sua evolução.'}</Text>
            </View>
            {showForm ? (
              <View style={styles.panel}>
                <Text style={styles.label}>E-mail ou usuário</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="person-outline" size={20} color="#94A3B8" />
                  <TextInput style={styles.input} value={identifier} onChangeText={setIdentifier}
                    placeholder="Seu e-mail ou usuário" placeholderTextColor="#94A3B8" autoCapitalize="none" autoCorrect={false} />
                </View>
                <Text style={styles.label}>Senha</Text>
                <View style={styles.inputRow}>
                  <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" />
                  <TextInput style={styles.input} value={password} onChangeText={setPassword} secureTextEntry={!visible}
                    placeholder="Sua senha" placeholderTextColor="#94A3B8" />
                  <TouchableOpacity onPress={() => setVisible(!visible)} style={styles.eye} accessibilityRole="button"
                    accessibilityLabel={visible ? 'Ocultar senha' : 'Mostrar senha'}>
                    <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={20} color="#CBD5E1" />
                  </TouchableOpacity>
                </View>
                <View style={styles.remember}>
                  <Text style={styles.muted}>Lembrar acesso</Text>
                  <Switch value={remember} onValueChange={setRemember} trackColor={{ true: '#22C55E', false: '#475569' }} />
                </View>
                <TouchableOpacity style={styles.primary} onPress={() => void submit()} disabled={busy} accessibilityRole="button">
                  {busy ? <ActivityIndicator color="#0F172A" /> : <Text style={styles.primaryText}>Entrar</Text>}
                </TouchableOpacity>
                <TouchableOpacity style={styles.textAction} onPress={onNavigateToRegister} accessibilityRole="button">
                  <Text style={styles.link}>Criar uma conta</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.actions}>
                <TouchableOpacity style={styles.primary} onPress={() => setShowForm(true)} accessibilityRole="button">
                  <Text style={styles.primaryText}>Entrar</Text>
                  <Ionicons name="arrow-forward" size={20} color="#0F172A" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.secondary} onPress={onNavigateToRegister} accessibilityRole="button">
                  <Text style={styles.secondaryText}>Criar uma conta</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.credit} onPress={() => void Linking.openURL('https://simonntech.github.io/portfolio/')}
            accessibilityRole="link" accessibilityLabel="Portfólio Simon N Tech">
            <Text style={styles.creditText}>Desenvolvido por</Text>
            <Image source={DEVELOPER_LOGO} style={styles.creditLogo} resizeMode="contain" />
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#140E1C' },
  scrim: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(20, 12, 30, 0.55)' },
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 48, paddingBottom: 20, alignItems: 'center' },
  main: { flexGrow: 1, justifyContent: 'center', width: '100%', maxWidth: 440, paddingVertical: 20 },
  brand: { alignItems: 'center', marginBottom: 28 },
  logo: { width: 140, height: 140 },
  accent: { width: 36, height: 3, borderRadius: 2, backgroundColor: '#4ADE80', marginBottom: 16 },
  heading: { color: '#F8FAFC', fontSize: 28, fontWeight: '800', textAlign: 'center', lineHeight: 34 },
  subtitle: { color: '#CBD5E1', fontSize: 16, lineHeight: 23, textAlign: 'center', marginTop: 8 },
  actions: { gap: 12 },
  primary: { minHeight: 54, borderRadius: 14, backgroundColor: '#4ADE80', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10, padding: 12 },
  primaryText: { color: '#0F172A', fontSize: 17, fontWeight: '700' },
  secondary: { minHeight: 54, borderRadius: 14, borderWidth: 1, borderColor: '#64748B', backgroundColor: '#1E293B', alignItems: 'center', justifyContent: 'center', padding: 12 },
  secondaryText: { color: '#F8FAFC', fontSize: 16, fontWeight: '700' },
  panel: { backgroundColor: '#1E293B', padding: 18, borderRadius: 18, borderWidth: 1, borderColor: '#475569' },
  label: { color: '#E2E8F0', fontSize: 15, fontWeight: '600', marginBottom: 8, marginTop: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#0F172A', borderRadius: 12, paddingHorizontal: 12, borderWidth: 1, borderColor: '#475569' },
  input: { flex: 1, minHeight: 48, color: '#F8FAFC', fontSize: 16 },
  eye: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  remember: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 12 },
  muted: { color: '#CBD5E1', fontSize: 15 },
  textAction: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  link: { color: '#4ADE80', fontWeight: '700', fontSize: 15 },
  credit: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 },
  creditText: { color: '#CBD5E1', fontSize: 12 },
  creditLogo: { width: 72, height: 24 },
});
