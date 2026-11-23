import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function CadastroScreen({ navigation, adicionarTarefa }) {
  const [nome, setNome] = useState('');

  function cadastrar() {
    if (!nome.trim()) {
      Alert.alert('Ops, Lula Molusco!', 'Digite uma missão antes de salvar!');
      return;
    }

    adicionarTarefa(nome.trim());
    setNome('');
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>
        <Text style={styles.emoji}>🧽⭐</Text>
        <Text style={styles.titulo}>Nova missão!</Text>
        <Text style={styles.subtitulo}>O que vamos fazer hoje, Bob?</Text>

        <TextInput
          style={styles.input}
          placeholder="Ex.: Trabalhar no Siri Cascudo"
          placeholderTextColor="#64828C"
          value={nome}
          onChangeText={setNome}
          maxLength={100}
        />

        <TouchableOpacity style={styles.botao} onPress={cadastrar}>
          <Text style={styles.textoBotao}>🍍 Salvar missão</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.textoVoltar}>Voltar para a Fenda</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#8DE3F5', padding: 20, justifyContent: 'center' },
  cartao: {
    backgroundColor: '#FFF8CC', padding: 22, borderRadius: 22,
    borderWidth: 3, borderColor: '#F5C542', alignItems: 'stretch'
  },
  emoji: { fontSize: 45, textAlign: 'center', marginBottom: 10 },
  titulo: { fontSize: 25, fontWeight: 'bold', color: '#075985', textAlign: 'center' },
  subtitulo: { color: '#39718A', fontSize: 15, textAlign: 'center', marginTop: 8, marginBottom: 20 },
  input: {
    backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#65CDE5',
    padding: 14, borderRadius: 12, fontSize: 15, marginBottom: 15, color: '#174B66'
  },
  botao: {
    backgroundColor: '#F5C542', padding: 15, borderRadius: 15,
    alignItems: 'center', borderWidth: 2, borderColor: '#E6A817'
  },
  textoBotao: { fontSize: 17, fontWeight: 'bold', color: '#174B66' },
  botaoVoltar: { padding: 12, alignItems: 'center', marginTop: 5 },
  textoVoltar: { color: '#075985', fontSize: 15, fontWeight: 'bold' }
});
