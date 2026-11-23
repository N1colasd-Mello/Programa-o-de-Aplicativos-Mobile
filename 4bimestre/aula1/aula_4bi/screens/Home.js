import React from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen({ navigation, tarefas, excluirTarefa }) {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#0088B8" barStyle="light-content" />

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View>
            <View style={styles.cabecalho}>
              <Text style={styles.emoji}>🍍 🫧 🌊</Text>
              <Text style={styles.titulo}>Fenda do Biquíni</Text>
              <Text style={styles.subtitulo}>As missões do Bob Esponja!</Text>
            </View>

            <TouchableOpacity
              style={styles.botao}
              onPress={() => navigation.navigate('Cadastro')}
            >
              <Text style={styles.textoBotao}>⭐ Nova missão</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoPerfil}
              onPress={() => navigation.navigate('Perfil')}
            >
              <Text style={styles.textoPerfil}>🧽 Ver perfil</Text>
            </TouchableOpacity>

            <Text style={styles.tituloLista}>📋 Lista de missões</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma missão por enquanto! 🐚</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.emojiTarefa}>🧽</Text>
            <Text style={styles.textoTarefa}>{item.nome}</Text>
            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => excluirTarefa(item.id)}
            >
              <Text style={styles.textoExcluir}>✖</Text>
            </TouchableOpacity>
          </View>
        )}
        ListFooterComponent={
          <Text style={styles.rodape}>🍍 Diversão garantida na Fenda do Biquíni!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#8DE3F5' },
  lista: { padding: 20, paddingBottom: 30 },
  cabecalho: {
    backgroundColor: '#FFF2A6', borderRadius: 20, padding: 20,
    alignItems: 'center', marginBottom: 20, borderWidth: 3,
    borderColor: '#F5C542'
  },
  emoji: { fontSize: 30, marginBottom: 8 },
  titulo: { fontSize: 25, fontWeight: 'bold', color: '#075985', textAlign: 'center' },
  subtitulo: { fontSize: 15, color: '#39718A', marginTop: 6, textAlign: 'center' },
  botao: {
    backgroundColor: '#F5C542', padding: 15, borderRadius: 15,
    alignItems: 'center', borderWidth: 2, borderColor: '#E6A817', marginBottom: 10
  },
  textoBotao: { fontSize: 17, fontWeight: 'bold', color: '#174B66' },
  botaoPerfil: {
    backgroundColor: '#FFFFFF', padding: 12, borderRadius: 15,
    alignItems: 'center', borderWidth: 2, borderColor: '#65CDE5', marginBottom: 20
  },
  textoPerfil: { fontSize: 15, fontWeight: 'bold', color: '#075985' },
  tituloLista: { fontSize: 20, fontWeight: 'bold', color: '#075985', marginBottom: 12 },
  item: {
    backgroundColor: '#FFFFFF', borderRadius: 14, padding: 12, marginBottom: 10,
    flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderColor: '#65CDE5'
  },
  emojiTarefa: { fontSize: 25, marginRight: 10 },
  textoTarefa: { fontSize: 15, color: '#174B66', fontWeight: '600', flex: 1 },
  botaoExcluir: { backgroundColor: '#FFDADA', padding: 9, borderRadius: 10, marginLeft: 8 },
  textoExcluir: { color: '#C62828', fontWeight: 'bold', fontSize: 16 },
  vazio: { color: '#075985', textAlign: 'center', marginTop: 25, fontSize: 16 },
  rodape: { color: '#075985', fontSize: 12, textAlign: 'center', marginTop: 16 }
});
