import { syncRemoteExercises } from './src/data/remoteExercises';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { NavigationBar } from 'expo-navigation-bar';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { PlanSelectionScreen, type SignupPlan } from './src/screens/PlanSelectionScreen';
import { ChangePasswordScreen } from './src/screens/ChangePasswordScreen';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function RootNavigator() {
  const { client, isLoading, mustChangePassword, logout } = useAuth();
  const [signupPlan, setSignupPlan] = useState<SignupPlan>('free');
  const [authScreen, setAuthScreen] = useState<'login' | 'loginForm' | 'register' | 'plans' | 'instructor'>('login');

  const [catalogReady, setCatalogReady] = useState(false);
  useEffect(() => {
    void syncRemoteExercises().finally(() => setCatalogReady(true));
  }, []);

  if (isLoading || !catalogReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
      </View>
    );
  }

  if (mustChangePassword) return <ChangePasswordScreen />;

  if (client?.role === 'instructor') return (
    <View style={styles.loadingContainer}>
      <Text style={{ color: '#F8FAFC', fontSize: 22, marginBottom: 16 }}>Cadastro de instrutor concluído</Text>
      <TouchableOpacity onPress={() => void logout()} accessibilityRole="button">
        <Text style={{ color: '#4ADE80', padding: 12 }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
  if (client) {
    return <HomeScreen />;
  }

  if (authScreen === 'plans') return <PlanSelectionScreen onBack={() => setAuthScreen('login')} onLogin={() => setAuthScreen('loginForm')} onContinue={(plan) => { setSignupPlan(plan); setAuthScreen('register'); }} />;
  if (authScreen === 'instructor') return <RegisterScreen instructor onNavigateToLogin={() => setAuthScreen('plans')} />;
  if (authScreen === 'register') {
    return <RegisterScreen plan={signupPlan} onNavigateToLogin={() => setAuthScreen('plans')} />;
  }

  return <LoginScreen initialShowLoginForm={authScreen === 'loginForm'} onNavigateToRegister={() => setAuthScreen('plans')} />;
}

export default function App() {
  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setHidden(true);
      // 'light' keeps the navigation area dark if Android briefly reveals it.
      NavigationBar.setStyle('light');
    }

    const appStateSubscription = AppState.addEventListener('change', (state) => {
      if (Platform.OS === 'android' && state === 'active') {
        NavigationBar.setHidden(true);
        NavigationBar.setStyle('light');
      }
    });

    const notificationResponseSubscription =
      Notifications.addNotificationResponseReceivedListener(() => {
        // Tapping the notification opens the app at its normal root screen.
        Notifications.clearLastNotificationResponse();
      });

    // Clear a response delivered while the process was closed so it is not
    // replayed on a later launch. Android itself brings the app to the front.
    if (Notifications.getLastNotificationResponse()) {
      Notifications.clearLastNotificationResponse();
    }

    void (async () => {
      try {
        if (Platform.OS === 'android') {
          await Notifications.setNotificationChannelAsync('workout-rest', {
            name: 'Fim do descanso',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250],
            sound: 'default',
            lightColor: '#4ADE80',
          });
        }
        const permission = await Notifications.getPermissionsAsync();
        if (!permission.granted) await Notifications.requestPermissionsAsync();
      } catch (error) {
        console.warn('Não foi possível configurar notificações:', error);
      }
    })();

    return () => {
      appStateSubscription.remove();
      notificationResponseSubscription.remove();
    };
  }, []);

  return (
    <View style={styles.appContainer}>
      <AuthProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </AuthProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
