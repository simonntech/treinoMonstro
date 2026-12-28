import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { api } from '../database/api';

type Page = 'instructors' | 'premium';
type Instructor = { id: string; name: string };
type WelcomeProps = { onChoose: () => void; onPage: (page: Page) => void };

export function FreeTrainingWelcome({ onChoose, onPage }: WelcomeProps) {
  return <View style={styles.card}>
    <Text style={styles.eyebrow}>PLANO GRATUITO</Text>
    <Text style={styles.title}>Escolha seu treino</Text>
    <Text style={styles.copy}>Explore as rotinas disponíveis. As sugestões de exercícios são organizadas com auxílio de inteligência artificial e servem como referência geral.</Text>
    <TouchableOpacity accessibilityRole="button" style={styles.primary} onPress={onChoose}>
      <Text style={styles.primaryText}>Conhecer e escolher rotinas</Text>
    </TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" style={styles.link} onPress={() => onPage('premium')}>
      <Text style={styles.linkText}>Conhecer o Premium</Text>
    </TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" style={styles.link} onPress={() => onPage('instructors')}>
      <Text style={styles.linkText}>Procurar instrutor afiliado</Text>
    </TouchableOpacity>
  </View>;
}

export function TrainingOptionsPage({ page, onBack }: { page: Page; onBack: () => void }) {
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [loading, setLoading] = useState(page === 'instructors');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [requestState, setRequestState] = useState<'idle' | 'sending' | 'pending' | 'active'>('idle');
  const [requestError, setRequestError] = useState('');
  const requestPremium = async () => {
    setRequestState('sending');
    setRequestError('');
    try {
      const result = await api<{ status: string }>('/subscription/upgrade-request', 'POST');
      setRequestState(result.status === 'active' ? 'active' : 'pending');
    } catch (reason) {
      setRequestState('idle');
      setRequestError(reason instanceof Error ? reason.message : 'Falha ao solicitar Premium.');
    }
  };
  useEffect(() => {
    if (page !== 'instructors') return;
    let active = true;
    void api<{ data: Instructor[] }>('/instructors').then(result => {
      if (active) setInstructors(result.data);
    }).catch((reason: unknown) => {
      if (active) setError(reason instanceof Error ? reason.message : 'Falha ao carregar instrutores.');
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [page, attempt]);
  const retry = () => { setError(''); setLoading(true); setAttempt(n => n + 1); };
  return <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
    <TouchableOpacity accessibilityRole="button" onPress={onBack} style={styles.link}><Text style={styles.linkText}>← Voltar aos treinos</Text></TouchableOpacity>
    {page === 'premium' ? <View style={styles.card}>
      <Text style={styles.eyebrow}>ASSINATURA</Text>
      <Text style={styles.title}>Plano Premium</Text>
      <Text style={styles.copy}>Com o Premium você pode montar sua própria ficha e escolher os exercícios. Valor de referência R$ 14,90 por mês.</Text>
      <Text style={styles.copy}>Solicite a alteração da assinatura. A ativação depende da confirmação da contratação.</Text>
      {requestState === 'pending' || requestState === 'active' ?
        <Text style={styles.copy}>{requestState === 'active' ? 'Assinatura já ativa.' : 'Solicitação registrada e aguardando confirmação.'}</Text> :
        <TouchableOpacity accessibilityRole="button" disabled={requestState === 'sending'} onPress={() => void requestPremium()} style={styles.primary}>
          {requestState === 'sending' ? <ActivityIndicator color="#0F172A" /> : <Text style={styles.primaryText}>Solicitar Premium</Text>}
        </TouchableOpacity>}
      {requestError ? <Text style={styles.copy}>{requestError}</Text> : null}
    </View> : <>
      <Text style={styles.title}>Instrutores afiliados</Text>
      <Text style={styles.copy}>Conheça os profissionais cadastrados para receber orientações sobre seus treinos.</Text>
      {loading ? <ActivityIndicator color="#22C55E" style={{ marginTop: 20 }} /> : error ? <View style={styles.card}>
        <Text style={styles.copy}>{error}</Text>
        <TouchableOpacity accessibilityRole="button" onPress={retry} style={styles.link}><Text style={styles.linkText}>Tentar novamente</Text></TouchableOpacity>
      </View> : instructors.length ? instructors.map(instructor => <View key={instructor.id} style={styles.card}>
        <Text style={styles.eyebrow}>INSTRUTOR</Text>
        <Text style={styles.title}>{instructor.name}</Text>
      </View>) : <View style={styles.card}><Text style={styles.copy}>Ainda não há instrutores cadastrados.</Text></View>}
    </>}
  </ScrollView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0F172A' },
  content: { padding: 20, paddingTop: 56, paddingBottom: 36 },
  card: { backgroundColor: '#172336', borderColor: '#334155', borderWidth: 1, borderRadius: 18, padding: 18, marginBottom: 16, marginTop: 8 },
  eyebrow: { color: '#4ADE80', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  title: { color: '#F8FAFC', fontSize: 22, fontWeight: '700', marginTop: 6 },
  copy: { color: '#CBD5E1', fontSize: 15, lineHeight: 22, marginTop: 8 },
  primary: { backgroundColor: '#22C55E', borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 16 },
  primaryText: { color: '#0F172A', fontWeight: '700' },
  link: { paddingVertical: 10 },
  linkText: { color: '#86EFAC', fontWeight: '600', fontSize: 15 },
});
