import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export const HomeScreen: React.FC = () => {
  const { client, logout } = useAuth();

  if (!client) {
    return null;
  }

  const imc =
    client.pesoKg && client.alturaCm
      ? (client.pesoKg / Math.pow(client.alturaCm / 100, 2)).toFixed(1)
      : null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Olá, {client.nomeCompleto.split(' ')[0]}!</Text>
          <Text style={styles.username}>@{client.usuario}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.goalBanner}>
        <Ionicons name="trophy-outline" size={24} color="#0F172A" />
        <View style={styles.goalTextWrapper}>
          <Text style={styles.goalLabel}>Objetivo atual</Text>
          <Text style={styles.goalValue}>{client.objetivo}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Dados do Cliente (SQLite Local)</Text>

        <InfoRow icon="person-outline" label="Nome completo" value={client.nomeCompleto} />
        <InfoRow icon="at-outline" label="Usuário" value={client.usuario} />
        <InfoRow icon="mail-outline" label="E-mail" value={client.email} />
        <InfoRow icon="male-female-outline" label="Sexo" value={client.sexo} />
        {client.telefone ? (
          <InfoRow icon="call-outline" label="Telefone" value={client.telefone} />
        ) : null}
        {client.dataNascimento ? (
          <InfoRow icon="calendar-outline" label="Nascimento" value={client.dataNascimento} />
        ) : null}
        {client.pesoKg ? (
          <InfoRow icon="fitness-outline" label="Peso" value={`${client.pesoKg} kg`} />
        ) : null}
        {client.alturaCm ? (
          <InfoRow icon="resize-outline" label="Altura" value={`${client.alturaCm} cm`} />
        ) : null}
        {imc ? <InfoRow icon="analytics-outline" label="IMC estimado" value={imc} /> : null}
      </View>
    </ScrollView>
  );
};

interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View style={styles.infoRow}>
    <View style={styles.infoLeft}>
      <Ionicons name={icon} size={18} color="#22C55E" />
      <Text style={styles.infoLabel}>{label}</Text>
    </View>
    <Text style={styles.infoValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingTop: 56,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: '#F8FAFC',
  },
  username: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  logoutText: {
    color: '#EF4444',
    fontWeight: '700',
    fontSize: 14,
  },
  goalBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#22C55E',
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    gap: 12,
  },
  goalTextWrapper: {
    flex: 1,
  },
  goalLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#064E3B',
    textTransform: 'uppercase',
  },
  goalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#94A3B8',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    maxWidth: '55%',
    textAlign: 'right',
  },
});
