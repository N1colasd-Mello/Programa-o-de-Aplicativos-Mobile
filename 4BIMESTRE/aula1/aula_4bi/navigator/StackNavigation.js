import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Login';
import HomeScreen from '../screens/Home';
import CadastroScreen from '../screens/Cadastro';
import PerfilScreen from '../screens/Perfil';

const Stack = createNativeStackNavigator();

export default function StackNavigation({
  tarefas,
  adicionarTarefa,
  excluirTarefa
}) {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0088B8' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#8DE3F5' }
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Entrar', headerShown: false }}
        />

        <Stack.Screen
          name="Inicio"
          options={{ title: '🍍 Fenda do Biquíni' }}
        >
          {props => (
            <HomeScreen
              {...props}
              tarefas={tarefas}
              excluirTarefa={excluirTarefa}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Cadastro"
          options={{ title: '⭐ Nova missão' }}
        >
          {props => (
            <CadastroScreen
              {...props}
              adicionarTarefa={adicionarTarefa}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Perfil"
          options={{ title: '🧽 Perfil do Bob' }}
        >
          {props => <PerfilScreen {...props} tarefas={tarefas} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
