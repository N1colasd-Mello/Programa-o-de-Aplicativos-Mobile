import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function PerfilScreen({ tarefas }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>🧽</Text>
      </View>

      <Text style={styles.titulo}>Bob Esponja</Text>
      <Text style={styles.subtitulo}>Funcionário do Siri Cascudo</Text>

      <View style={styles.card}>
        <Text style={styles.label}>MISSÕES CADASTRADAS</Text>
        <Text style={styles.numero}>{tarefas.length}</Text>
        <Text style={styles.texto}>Aventura na Fenda do Biquíni</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#8DE3F5', alignItems: 'center', padding: 20 },
  avatar: {
    width: 110, height: 110, borderRadius: 55, backgroundColor: '#FFF2A6',
    borderWidth: 4, borderColor: '#F5C542', justifyContent: 'center', alignItems: 'center', marginTop: 30
  },
  avatarTexto: { fontSize: 58 },
  titulo: { color: '#075985', fontSize: 28, fontWeight: 'bold', marginTop: 18 },
  subtitulo: { color: '#39718A', fontSize: 15, marginTop: 6 },
  card: {
    width: '100%', backgroundColor: '#FFF8CC', borderRadius: 18, borderWidth: 3,
    borderColor: '#F5C542', alignItems: 'center', marginTop: 30, padding: 22
  },
  label: { color: '#39718A', fontSize: 12, fontWeight: 'bold' },
  numero: { color: '#075985', fontSize: 44, fontWeight: 'bold', marginTop: 8 },
  texto: { color: '#39718A', fontSize: 14, marginTop: 5 }
});
