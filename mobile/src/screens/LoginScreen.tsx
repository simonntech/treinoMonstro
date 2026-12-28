import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  Linking,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { LOGO_IMAGE } from '../data/exerciseImages';

const LOGIN_BACKGROUND = require('../../assets/login-bg.jpeg');
const DEVELOPER_LOGO = require('../../assets/stlogo.png');

interface LoginScreenProps {
  initialShowLoginForm?: boolean;
  onNavigateToRegister: () => void;
  onNavigateToPlans: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigateToRegister, onNavigateToPlans, initialShowLoginForm = false }) => {
  const { login, rememberedCredentials } = useAuth();

  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrarSenha, setLembrarSenha] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(initialShowLoginForm);

  useEffect(() => {
    if (rememberedCredentials?.lembrar) {
      setIdentificador(rememberedCredentials.identificador);
      setSenha(rememberedCredentials.senha);
      setLembrarSenha(true);
    }
  }, [rememberedCredentials]);

  async function handleLogin() {
    if (!identificador.trim() || !senha) {
      Alert.alert('Atenção', 'Preencha seu e-mail/usuário e sua senha.');
      return;
    }

    setSubmitting(true);
    try {
      await login(identificador, senha, lembrarSenha);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao fazer login.';
      Alert.alert('Falha no login', message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ImageBackground
      source={LOGIN_BACKGROUND}
      style={styles.background}
      imageStyle={styles.backgroundImage}
      blurRadius={Platform.OS === 'ios' ? 8 : 4}
    >
    <View style={styles.scrim} />
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {showLoginForm ? <View style={styles.header}>
          <Image
            source={LOGO_IMAGE}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>
            {showLoginForm ? 'Acesse sua conta para continuar' : 'Seu próximo treino começa aqui'}
          </Text>
        </View> : null}

        {showLoginForm ? (
        <View style={styles.card}>
          <Text style={styles.label}>E-mail ou Usuário</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="person-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="seu@email.com ou usuario"
              placeholderTextColor="#64748B"
              autoCapitalize="none"
              autoCorrect={false}
              value={identificador}
              onChangeText={setIdentificador}
            />
          </View>

          <Text style={styles.label}>Senha</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color="#94A3B8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Sua senha"
              placeholderTextColor="#64748B"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />
            <TouchableOpacity
              onPress={() => setMostrarSenha((prev) => !prev)}
              style={styles.eyeButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons
                name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#94A3B8"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.rememberRow}>
            <Text style={styles.rememberText}>Lembrar senha</Text>
            <Switch
              value={lembrarSenha}
              onValueChange={setLembrarSenha}
              trackColor={{ false: '#334155', true: '#10B981' }}
              thumbColor={lembrarSenha ? '#ECFDF5' : '#CBD5E1'}
            />
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, submitting && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#0F172A" />
            ) : (
              <Text style={styles.primaryButtonText}>Entrar</Text>
            )}
          </TouchableOpacity>
        </View>
        ) : (
          <View style={styles.welcomeContent}>
            <View style={styles.header}>
              <Image source={LOGO_IMAGE} style={styles.logoImage} resizeMode="contain" />
              <Text style={styles.subtitle}>Seu próximo treino começa aqui</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.primaryButton} onPress={() => setShowLoginForm(true)} accessibilityRole="button">
                <Ionicons name="log-in-outline" size={20} color="#0F172A" />
                <Text style={styles.primaryButtonText}>Entrar com Login</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.secondaryButton} onPress={onNavigateToRegister} accessibilityRole="button">
                <Ionicons name="person-add-outline" size={20} color="#F8FAFC" />
                <Text style={styles.secondaryButtonText}>Cadastrar</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.secondaryButton} onPress={onNavigateToPlans} accessibilityRole="button">
              <Ionicons name="pricetags-outline" size={20} color="#F8FAFC" />
              <Text style={styles.secondaryButtonText}>Conheça Nossos Planos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.creditsLink}
              onPress={() => Linking.openURL('https://simonntech.github.io/portfolio/')}
              accessibilityRole="link"
              accessibilityLabel="Desenvolvido por Simon N Tech. Abrir portfólio."
            >
              <Text style={styles.creditsText}>Desenvolvido por</Text>
              <Image source={DEVELOPER_LOGO} style={styles.developerLogo} resizeMode="contain" />
            </TouchableOpacity>
          </View>
        )}

        {showLoginForm ? <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda não tem conta?</Text>
          <TouchableOpacity onPress={onNavigateToRegister}>
            <Text style={styles.footerLink}> Cadastre-se</Text>
          </TouchableOpacity>
        </View> : null}
      </ScrollView>
    </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(2, 6, 23, 0.68)',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoImage: {
    width: 156,
    height: 156,
    marginBottom: 16,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  subtitle: {
    fontSize: 15,
    color: '#94A3B8',
    marginTop: 6,
  },
  card: {
    backgroundColor: 'rgba(15, 23, 42, 0.88)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 8,
    marginTop: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 48,
    color: '#F8FAFC',
    fontSize: 15,
  },
  eyeButton: {
    padding: 4,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 22,
  },
  rememberText: {
    fontSize: 14,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  primaryButton: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: '#22C55E',
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actions: {
    gap: 14,
    width: '100%',
  },
  welcomeContent: {
    width: '100%',
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  creditsLink: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 10,
    position: 'absolute',
    bottom: 8,
    left: 24,
    right: 24,
    opacity: 0.78,
  },
  creditsText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '500',
  },
  developerLogo: {
    width: 78,
    height: 26,
  },
  secondaryButton: {
    flexDirection: 'row',
    gap: 10,
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(248, 250, 252, 0.48)',
  },
  secondaryButtonText: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  footerLink: {
    color: '#22C55E',
    fontSize: 14,
    fontWeight: '700',
  },
});
