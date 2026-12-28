import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = { onBack: () => void; onInstructorRegister: () => void };

const plans = [
  {
    title: 'Usuário comum',
    price: 'Grátis',
    image: require('../../assets/planos/usuario.png'),
    description: 'Treine por conta própria com rotinas básicas e acompanhe sua evolução.',
    features: ['Rotinas básicas disponíveis', 'Registro de treinos, cargas e peso'],
  },
  {
    title: 'Instrutor(a)',
    price: 'Valor a definir',
    image: require('../../assets/planos/instrutor.png'),
    description: 'Organize seus alunos e prepare fichas de treino personalizadas.',
    features: ['Cadastro de alunos', 'Criação e atribuição de fichas', 'Consulta ao histórico dos alunos'],
  },
  {
    title: 'Aluno de instrutor',
    price: 'Valor a definir',
    image: require('../../assets/planos/aluno.jpg'),
    description: 'Acesse as fichas que seu instrutor atribuir ao seu perfil.',
    features: ['Acesso por convite do instrutor', 'Registro de sessões e cargas', 'Fichas gerenciadas pelo instrutor'],
  },
];

export function PlansScreen({ onBack, onInstructorRegister }: Props) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.back} onPress={onBack} accessibilityRole="button">
        <Ionicons name="arrow-back" size={22} color="#E2E8F0" />
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>
      <Text style={styles.eyebrow}>TREINOMONSTRO</Text>
      <Text style={styles.heading} accessibilityRole="header">Conheça Nossos Planos</Text>
      <Text style={styles.intro}>Veja qual perfil combina com seu treino e confira os custos disponíveis.</Text>
      {plans.map((plan) => (
        <View key={plan.title} style={styles.card}>
          <Image source={plan.image} style={styles.image} resizeMode="cover" accessibilityLabel={plan.title} />
          <View style={styles.body}>
            <Text style={styles.title} accessibilityRole="header">{plan.title}</Text>
            <Text style={styles.price}>{plan.price}</Text>
            <Text style={styles.description}>{plan.description}</Text>
            {plan.features.map((feature) => (
              <View key={feature} style={styles.feature}>
                <Ionicons name="checkmark-circle-outline" size={19} color="#4ADE80" />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
            {plan.title === 'Instrutor(a)' && (
              <TouchableOpacity style={styles.button} onPress={onInstructorRegister} accessibilityRole="button">
                <Text style={styles.buttonText}>Cadastrar como instrutor(a)</Text>
                <Ionicons name="arrow-forward" size={19} color="#0F172A" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}
      <Text style={styles.note}>Os valores de instrutor e de aluno vinculado ainda não foram definidos. O acesso do aluno é criado pelo instrutor.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, paddingTop: 48, paddingBottom: 40 },
  back: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, alignSelf: 'flex-start', marginBottom: 18 },
  backText: { color: '#E2E8F0', fontSize: 16 },
  eyebrow: { color: '#4ADE80', fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  heading: { color: '#F8FAFC', fontSize: 32, fontWeight: '800', marginTop: 6 },
  intro: { color: '#CBD5E1', fontSize: 16, lineHeight: 24, marginTop: 8, marginBottom: 20 },
  card: { backgroundColor: '#1E293B', borderRadius: 18, overflow: 'hidden', marginBottom: 18, borderWidth: 1, borderColor: '#334155' },
  image: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#26374A' },
  body: { padding: 18 },
  title: { color: '#F8FAFC', fontSize: 23, fontWeight: '700' },
  price: { color: '#4ADE80', fontSize: 18, fontWeight: '700', marginTop: 5 },
  description: { color: '#CBD5E1', fontSize: 15, lineHeight: 22, marginVertical: 12 },
  feature: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginTop: 7 },
  featureText: { flex: 1, color: '#E2E8F0', fontSize: 15, lineHeight: 21 },
  button: { minHeight: 48, marginTop: 18, paddingHorizontal: 12, borderRadius: 12, backgroundColor: '#4ADE80', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  buttonText: { color: '#0F172A', fontSize: 15, fontWeight: '700', flexShrink: 1 },
  note: { color: '#94A3B8', fontSize: 13, lineHeight: 19 },
});
