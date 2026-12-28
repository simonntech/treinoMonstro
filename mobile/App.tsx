import React, { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Platform, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import { NavigationBar } from 'expo-navigation-bar';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { HomeScreen } from './src/screens/HomeScreen';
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
  const { client, isLoading, mustChangePassword } = useAuth();
  const [authScreen, setAuthScreen] = useState<'login' | 'register'>('login');

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22C55E" />
      </View>
    );
  }

  if (mustChangePassword) return <ChangePasswordScreen />;

  if (client) {
    return <HomeScreen />;
  }

  if (authScreen === 'register') {
    return <RegisterScreen onNavigateToLogin={() => setAuthScreen('login')} />;
  }

  return <LoginScreen onNavigateToRegister={() => setAuthScreen('register')} />;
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
