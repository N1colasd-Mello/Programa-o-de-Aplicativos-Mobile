import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function LoginScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    if (!nome.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha o nome e a senha!');
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'Inicio' }]
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>
        <Text style={styles.emoji}>🧽</Text>
        <Text style={styles.titulo}>Fenda do Biquíni</Text>
        <Text style={styles.subtitulo}>Entre para ver suas missões</Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Bob Esponja"
          placeholderTextColor="#64828C"
          value={nome}
          onChangeText={setNome}
          maxLength={60}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#64828C"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
          maxLength={40}
        />

        <TouchableOpacity style={styles.botao} onPress={entrar}>
          <Text style={styles.textoBotao}>ENTRAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8DE3F5',
    justifyContent: 'center',
    padding: 20
  },
  cartao: {
    backgroundColor: '#FFF8CC',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: '#F5C542',
    padding: 22
  },
  emoji: { fontSize: 55, textAlign: 'center', marginBottom: 8 },
  titulo: {
    color: '#075985',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitulo: {
    color: '#39718A',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20
  },
  label: {
    color: '#075985',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#65CDE5',
    borderRadius: 12,
    color: '#174B66',
    fontSize: 15,
    marginBottom: 15,
    padding: 14
  },
  botao: {
    backgroundColor: '#F5C542',
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#E6A817',
    alignItems: 'center',
    padding: 15,
    marginTop: 5
  },
  textoBotao: {
    color: '#174B66',
    fontSize: 17,
    fontWeight: 'bold'
  }
});
