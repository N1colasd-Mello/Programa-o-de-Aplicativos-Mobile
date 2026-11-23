import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CadastroScreen from '../screens/Cadastro';
import HomeScreen from '../screens/Home';
import LoginScreen from '../screens/Login';
import PerfilScreen from '../screens/Perfil';

const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#05060a',
    card: '#0d111c',
    border: '#1d2b45',
    primary: '#8b5cf6',
    text: '#f4f4f5'
  }
};

export default function StackNavigation({ user }) {
  return (
    <NavigationContainer theme={tema}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0d111c' },
          headerShadowVisible: false,
          headerTintColor: '#f4f4f5',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#05060a' }
        }}
      >
        {user ? (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'PLAYER ONE' }}
            />
            <Stack.Screen
              name="Cadastro"
              component={CadastroScreen}
              options={{ title: 'ADICIONAR GAME' }}
            />
            <Stack.Screen
              name="Perfil"
              component={PerfilScreen}
              options={{ title: 'MEU PERFIL' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ title: 'PLAYER ONE', headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
