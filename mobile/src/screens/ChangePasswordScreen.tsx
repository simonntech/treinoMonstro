import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

export function ChangePasswordScreen() {
  const { changeInitialPassword, logout } = useAuth();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (password !== confirmation) { Alert.alert('Senhas diferentes', 'Confirme a nova senha.'); return; }
    setBusy(true);
    try { await changeInitialPassword(password); }
    catch (error) { Alert.alert('Não foi possível alterar', error instanceof Error ? error.message : 'Tente novamente.'); }
    finally { setBusy(false); }
  }
  return <View style={styles.container}>
    <Text style={styles.title}>Crie sua senha</Text>
    <Text style={styles.text}>Troque a senha provisória para acessar seu treino. Use 8 ou mais caracteres, maiúscula e caractere especial.</Text>
    <TextInput style={styles.input} placeholder="Nova senha" placeholderTextColor="#a8a0b2" secureTextEntry autoCapitalize="none" autoComplete="new-password" value={password} onChangeText={setPassword} />
    <TextInput style={styles.input} placeholder="Confirmar senha" placeholderTextColor="#a8a0b2" secureTextEntry autoCapitalize="none" autoComplete="new-password" value={confirmation} onChangeText={setConfirmation} />
    <TouchableOpacity disabled={busy || !password || !confirmation} style={styles.button} onPress={() => void submit()}>
      <Text style={styles.buttonText}>{busy ? 'Salvando…' : 'Salvar nova senha'}</Text>
    </TouchableOpacity>
    <TouchableOpacity onPress={() => void logout()}><Text style={styles.text}>Sair</Text></TouchableOpacity>
  </View>;
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 16, backgroundColor: '#17131e' },
  title: { fontSize: 28, color: '#c2f438', fontWeight: '700' },
  text: { color: '#e4dbea', fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#584962', borderRadius: 10, padding: 14, color: '#fff' },
  button: { backgroundColor: '#c2f438', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#17131e', fontWeight: '700' },
});
