import React, { useState } from 'react';
import { Alert, Linking, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export type SignupPlan = 'free' | 'premium';
type Props = {
  onBack: () => void;
  onLogin: () => void;
  onContinue: (plan: SignupPlan) => void;
};

const options = [
  { id: 'free' as const, title: 'Plano Gratuito', icon: 'barbell-outline' as const,
    description: 'Escolha rotinas prontas e registre seus treinos, cargas e peso.',
    cost: 'Grátis' },
  { id: 'premium' as const, title: 'Plano Premium', icon: 'options-outline' as const,
    description: 'Monte seu próprio treino com os exercícios que preferir.',
    cost: 'R$ 14,90/mês · sugestão de lançamento' },
];

const instructorPlans = [
  { title: 'Instrutor Essencial', limit: 'Até 10 alunos', price: 'R$ 39,90/mês' },
  { title: 'Instrutor Pro', limit: 'De 11 a 50 alunos', price: 'R$ 99,90/mês' },
  { title: 'Academia', limit: 'Até 200 alunos · proposta inicial', price: 'A partir de R$ 199,90/mês' },
];

async function openInstructorRegistration() {
  try {
    const api = process.env.EXPO_PUBLIC_API_URL ||
      `http://${Platform.OS === 'android' ? '10.0.2.2' : 'localhost'}:3333/api/v1`;
    const web = new URL(process.env.EXPO_PUBLIC_WEB_URL || api.replace(/\/api\/v1\/?$/, ''));
    if (!process.env.EXPO_PUBLIC_WEB_URL) web.port = '5173';
    web.searchParams.set('cadastro', 'instrutor');
    await Linking.openURL(web.toString());
  } catch {
    Alert.alert('Não foi possível abrir o cadastro', 'Confira a conexão e o endereço do painel web.');
  }
}

export function PlanSelectionScreen({ onBack, onLogin, onContinue }: Props) {
  const [selected, setSelected] = useState<SignupPlan>('free');
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <TouchableOpacity onPress={onBack} style={styles.back} accessibilityRole="button">
        <Ionicons name="arrow-back" size={22} color="#E2E8F0" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>
      <Text style={styles.heading} accessibilityRole="header">Crie sua conta</Text>
      <Text style={styles.intro}>Escolha o plano para continuar seu cadastro.</Text>
      <View style={styles.options}>
        {options.map((option) => {
          const active = selected === option.id;
          return (
            <TouchableOpacity key={option.id} onPress={() => setSelected(option.id)}
              accessibilityRole="radio" accessibilityState={{ checked: active }}
              style={[styles.card, active && styles.activeCard]}>
              <View style={styles.cardTop}>
                <View style={styles.iconBox}>
                  <Ionicons name={option.icon} size={22} color={active ? '#4ADE80' : '#CBD5E1'} />
                </View>
                <View style={styles.cardHeading}>
                  <Text style={styles.title}>{option.title}</Text>
                  <Text style={styles.cost}>{option.cost}</Text>
                </View>
                <View style={[styles.radio, active && styles.activeRadio]}>
                  {active && <View style={styles.dot} />}
                </View>
              </View>
              <Text style={styles.description}>{option.description}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity style={styles.primary} onPress={() => onContinue(selected)} accessibilityRole="button">
        <Text style={styles.primaryText}>Continuar com {selected === 'free' ? 'Gratuito' : 'Premium'}</Text>
        <Ionicons name="arrow-forward" size={20} color="#0F172A" />
      </TouchableOpacity>
      <View style={styles.info}>
        <Ionicons name="information-circle-outline" size={23} color="#CBD5E1" />
        <View style={styles.infoBody}>
          <Text style={styles.infoTitle}>É aluno de instrutor filiado?</Text>
          <Text style={styles.description}>Você não precisa se cadastrar aqui. Peça orientações ao(à) seu(sua) instrutor(a) para acessar sua conta.</Text>
          <TouchableOpacity style={styles.secondary} onPress={onLogin} accessibilityRole="button">
            <Text style={styles.secondaryText}>Voltar para o login</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.instructorCard}>
        <View style={styles.cardTop}>
          <View style={styles.iconBox}><Ionicons name="people-outline" size={22} color="#4ADE80" /></View>
          <Text style={[styles.infoTitle, styles.cardHeading]}>Sou instrutor(a)</Text>
        </View>
        <Text style={styles.description}>Escolha uma faixa para sua carteira de alunos.</Text>
        {instructorPlans.map((plan) => (
          <View key={plan.title} style={styles.tier}>
            <Text style={styles.title}>{plan.title}</Text>
            <Text style={styles.cost}>{plan.limit}</Text>
            <Text style={styles.tierPrice}>{plan.price}</Text>
          </View>
        ))}
        <TouchableOpacity style={styles.secondary} onPress={() => void openInstructorRegistration()} accessibilityRole="link">
          <Text style={styles.secondaryText}>Cadastrar no painel web</Text>
          <Ionicons name="open-outline" size={18} color="#4ADE80" />
        </TouchableOpacity>
      </View>
      <Text style={styles.note}>Valores sugeridos para lançamento. A cobrança ainda não está disponível.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0F172A' },
  content: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 32 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', minHeight: 44, marginBottom: 14 },
  backText: { color: '#E2E8F0', fontSize: 16 },
  heading: { color: '#F8FAFC', fontSize: 30, fontWeight: '800' },
  intro: { color: '#CBD5E1', fontSize: 16, lineHeight: 23, marginTop: 6 },
  options: { gap: 12, marginTop: 22 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#475569', backgroundColor: '#1E293B' },
  activeCard: { borderColor: '#4ADE80', backgroundColor: '#16352D' },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: '#26374A', alignItems: 'center', justifyContent: 'center' },
  cardHeading: { flex: 1 },
  title: { color: '#F8FAFC', fontSize: 19, fontWeight: '700' },
  cost: { color: '#CBD5E1', fontSize: 14, marginTop: 2 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#94A3B8', alignItems: 'center', justifyContent: 'center' },
  activeRadio: { borderColor: '#4ADE80' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#4ADE80' },
  description: { color: '#CBD5E1', fontSize: 15, lineHeight: 22, marginTop: 9 },
  primary: { minHeight: 50, borderRadius: 12, backgroundColor: '#4ADE80', marginTop: 20, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#0F172A', fontSize: 16, fontWeight: '700', flexShrink: 1 },
  info: { marginTop: 24, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#334155', flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  infoBody: { flex: 1 },
  infoTitle: { color: '#F8FAFC', fontSize: 17, fontWeight: '700' },
  secondary: { minHeight: 48, marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start' },
  secondaryText: { color: '#4ADE80', fontSize: 15, fontWeight: '700', flexShrink: 1 },
  instructorCard: { marginTop: 16, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#475569', backgroundColor: '#1E293B' },
  tier: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#334155' },
  tierPrice: { color: '#4ADE80', fontSize: 15, fontWeight: '700', marginTop: 4 },
  note: { color: '#CBD5E1', fontSize: 13, lineHeight: 19, marginTop: 16 },
});
