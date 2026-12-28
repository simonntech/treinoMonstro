import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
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
import { ObjetivoTreino, Sexo } from '../types/client';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
  instructor?: boolean;
  plan?: 'free' | 'premium';
}

const SEXOS: Sexo[] = ['Masculino', 'Feminino', 'Outro'];
const OBJETIVOS: ObjetivoTreino[] = [
  'Hipertrofia',
  'Emagrecimento',
  'Condicionamento',
  'Força',
  'Saúde e Bem-estar',
];

const PASSWORD_RULES = [
  { label: 'Pelo menos 8 caracteres', valid: (value: string) => value.length >= 8 },
  { label: 'Uma letra maiúscula', valid: (value: string) => /[A-Z]/.test(value) },
  { label: 'Um caractere especial', valid: (value: string) => /[^A-Za-z0-9]/.test(value) },
  { label: 'Não ser uma sequência numérica', valid: (value: string) => !/^\d+$/.test(value) && !/\d{4,}/.test(value) },
];

export const RegisterScreen: React.FC<RegisterScreenProps> = ({ onNavigateToLogin, instructor = false, plan = 'free' }) => {
  const { register } = useAuth();

  const [nomeCompleto, setNomeCompleto] = useState('');
  const [usuario, setUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [sexo, setSexo] = useState<Sexo>('Masculino');
  const [objetivo, setObjetivo] = useState<ObjetivoTreino>('Hipertrofia');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [pesoKg, setPesoKg] = useState('');
  const [metaPesoKg, setMetaPesoKg] = useState('');
  const [alturaCm, setAlturaCm] = useState('');
  const [lembrarSenha, setLembrarSenha] = useState(true);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleRegister() {
    if (!nomeCompleto.trim() || !usuario.trim() || !email.trim() || !senha) {
      Alert.alert('Campos obrigatórios', 'Preencha nome completo, usuário, e-mail e senha.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('E-mail inválido', 'Informe um endereço de e-mail válido.');
      return;
    }

    if (usuario.trim().length < 3) {
      Alert.alert('Usuário inválido', 'O nome de usuário deve ter pelo menos 3 caracteres.');
      return;
    }

    if (PASSWORD_RULES.some((rule) => !rule.valid(senha))) {
      Alert.alert('Senha fraca', 'A senha precisa cumprir todos os requisitos indicados.');
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert('Senhas diferentes', 'A confirmação de senha não confere.');
      return;
    }

    const parsedPeso = pesoKg.trim() ? Number(pesoKg.replace(',', '.')) : undefined;
    const parsedMetaPeso = metaPesoKg.trim() ? Number(metaPesoKg.replace(',', '.')) : undefined;
    const parsedAltura = alturaCm.trim() ? Number(alturaCm.replace(',', '.')) : undefined;

    if (parsedPeso !== undefined && (Number.isNaN(parsedPeso) || parsedPeso <= 0)) {
      Alert.alert('Peso inválido', 'Informe um peso válido em kg.');
      return;
    }

    if (parsedAltura !== undefined && (Number.isNaN(parsedAltura) || parsedAltura <= 0)) {
      Alert.alert('Altura inválida', 'Informe uma altura válida em cm.');
      return;
    }
    if (parsedMetaPeso !== undefined && (Number.isNaN(parsedMetaPeso) || parsedMetaPeso <= 0)) {
      Alert.alert('Meta inválida', 'Informe um peso-meta válido em kg.');
      return;
    }

    setSubmitting(true);
    try {
      await register(
        {
          nomeCompleto,
          usuario,
          email,
          senha,
          sexo,
          objetivo,
          telefone,
          dataNascimento,
          pesoKg: parsedPeso,
          metaPesoKg: parsedMetaPeso,
          alturaCm: parsedAltura,
        },
        lembrarSenha,
        instructor ? 'instructor' : plan
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro ao cadastrar cliente.';
      Alert.alert('Erro no cadastro', message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={onNavigateToLogin} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#F8FAFC" />
          </TouchableOpacity>
          <View>
            <Text style={styles.title}>{instructor ? 'Cadastro de instrutor(a)' : 'Criar Conta'}</Text>
            <Text style={styles.subtitle}>{instructor ? 'Perfil de instrutor(a)' : plan === 'premium' ? 'Plano Premium' : 'Plano Gratuito'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Dados de Acesso</Text>

          <Text style={styles.label}>Nome completo *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: João da Silva"
            placeholderTextColor="#64748B"
            value={nomeCompleto}
            onChangeText={setNomeCompleto}
          />

          <Text style={styles.label}>Usuário *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: joaosilva"
            placeholderTextColor="#64748B"
            autoCapitalize="none"
            autoCorrect={false}
            value={usuario}
            onChangeText={setUsuario}
          />

          <Text style={styles.label}>E-mail *</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            placeholderTextColor="#64748B"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha *</Text>
          <View style={styles.passwordWrapper}>
            <TextInput
              style={styles.passwordInput}
            placeholder="Crie uma senha forte"
              placeholderTextColor="#64748B"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />
            <TouchableOpacity
              onPress={() => setMostrarSenha((prev) => !prev)}
              style={styles.eyeButton}
            >
              <Ionicons
                name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color="#94A3B8"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.passwordRules}>
            {PASSWORD_RULES.map((rule) => {
              const valid = rule.valid(senha);
              return (
                <View key={rule.label} style={styles.passwordRule}>
                  <Ionicons name={valid ? 'checkmark-circle' : 'ellipse-outline'} size={15} color={valid ? '#4ADE80' : '#94A3B8'} />
                  <Text style={[styles.passwordRuleText, valid && styles.passwordRuleValid]}>{rule.label}</Text>
                </View>
              );
            })}
          </View>

          <Text style={styles.label}>Confirmar senha *</Text>
          <TextInput
            style={styles.input}
            placeholder="Repita a senha"
            placeholderTextColor="#64748B"
            secureTextEntry={!mostrarSenha}
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
          />

          <Text style={styles.sectionTitle}>Perfil do Cliente</Text>

          <Text style={styles.label}>Sexo *</Text>
          <View style={styles.chipGroup}>
            {SEXOS.map((item) => {
              const selected = sexo === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => setSexo(item)}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Objetivo</Text>
          <View style={styles.chipGroup}>
            {OBJETIVOS.map((item) => {
              const selected = objetivo === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => setObjetivo(item)}
                >
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.label}>Telefone (opcional)</Text>
          <TextInput
            style={styles.input}
            placeholder="(11) 99999-9999"
            placeholderTextColor="#64748B"
            keyboardType="phone-pad"
            value={telefone}
            onChangeText={setTelefone}
          />

          <Text style={styles.label}>Data de nascimento (opcional)</Text>
          <TextInput
            style={styles.input}
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#64748B"
            value={dataNascimento}
            onChangeText={setDataNascimento}
          />

          <View style={styles.row}>
            <View style={styles.halfCol}>
              <Text style={styles.label}>Peso (kg)</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 75"
                placeholderTextColor="#64748B"
                keyboardType="numeric"
                value={pesoKg}
                onChangeText={setPesoKg}
              />
            </View>
            <View style={styles.halfCol}>
              <Text style={styles.label}>Altura (cm)</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 175"
                placeholderTextColor="#64748B"
                keyboardType="numeric"
                value={alturaCm}
                onChangeText={setAlturaCm}
              />
            </View>
          </View>

          {(objetivo === 'Hipertrofia' || objetivo === 'Emagrecimento') ? (
            <View style={styles.goalCard}>
              <Ionicons name={objetivo === 'Hipertrofia' ? 'trending-up-outline' : 'trending-down-outline'} size={20} color="#22C55E" />
              <View style={styles.goalContent}>
                <Text style={styles.goalTitle}>{objetivo === 'Hipertrofia' ? 'Meta de ganho de peso' : 'Meta de perda de peso'}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={pesoKg ? `Peso desejado (kg), atual ${pesoKg}` : 'Defina o peso desejado (kg)'}
                  placeholderTextColor="#64748B"
                  keyboardType="decimal-pad"
                  value={metaPesoKg}
                  onChangeText={setMetaPesoKg}
                />
              </View>
            </View>
          ) : null}

          <View style={styles.rememberRow}>
            <Text style={styles.rememberText}>Lembrar senha neste dispositivo</Text>
            <Switch
              value={lembrarSenha}
              onValueChange={setLembrarSenha}
              trackColor={{ false: '#334155', true: '#10B981' }}
              thumbColor={lembrarSenha ? '#ECFDF5' : '#CBD5E1'}
            />
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, submitting && styles.buttonDisabled]}
            onPress={handleRegister}
            disabled={submitting}
          >
            {submitting ? (
              <ActivityIndicator color="#0F172A" />
            ) : (
              <Text style={styles.primaryButtonText}>Criar Cadastro</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já possui uma conta?</Text>
          <TouchableOpacity onPress={onNavigateToLogin}>
            <Text style={styles.footerLink}> Fazer login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#22C55E',
    marginTop: 8,
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    height: 46,
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
    color: '#F8FAFC',
    fontSize: 15,
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    height: 46,
    color: '#F8FAFC',
    fontSize: 15,
  },
  passwordRules: {
    marginTop: 8,
    marginBottom: 10,
    gap: 5,
  },
  passwordRule: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  passwordRuleText: {
    color: '#94A3B8',
    fontSize: 12,
  },
  passwordRuleValid: {
    color: '#4ADE80',
  },
  eyeButton: {
    padding: 4,
  },
  chipGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  chipSelected: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  chipText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: '#0F172A',
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfCol: {
    flex: 1,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#0F172A',
    borderWidth: 1,
    borderColor: '#334155',
  },
  goalContent: { flex: 1, gap: 8 },
  goalTitle: { color: '#E2E8F0', fontSize: 13, fontWeight: '700' },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
  },
  rememberText: {
    fontSize: 14,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  primaryButton: {
    backgroundColor: '#22C55E',
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: 20,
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
