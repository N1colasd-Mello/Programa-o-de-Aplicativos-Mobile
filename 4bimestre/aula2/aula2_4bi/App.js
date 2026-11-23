import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { onAuthStateChanged } from 'firebase/auth';

import StackNavigation from './navigator/StackNavigation';
import { auth } from './firebase/firebase';

export default function App() {
  const [user, setUser] = useState(null);
  const [verificandoSessao, setVerificandoSessao] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (usuario) => {
        setUser(usuario);
        setVerificandoSessao(false);
      },
      (error) => {
        console.error('Erro ao verificar a sessão:', error);
        setVerificandoSessao(false);
      }
    );

    return unsubscribe;
  }, []);

  return (
    <SafeAreaProvider>
      {verificandoSessao ? (
        <View style={styles.loading}>
          <ActivityIndicator color="#8b5cf6" size="large" />
        </View>
      ) : (
        <StackNavigation user={user} />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: '#05060a',
    flex: 1,
    justifyContent: 'center'
  }
});
