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

            <View style={styles.resumo}>
              <View style={styles.resumoItem}>
                <Text style={styles.resumoNumero}>{tarefas.length}</Text>
                <Text style={styles.resumoLegenda}>missões</Text>
              </View>
              <View style={styles.resumoDivisor} />
              <View style={styles.resumoObjetivo}>
                <Text style={styles.resumoRotulo}>PRÓXIMO OBJETIVO</Text>
                <Text style={styles.resumoTexto} numberOfLines={2}>
                  {tarefas[0]?.nome || 'Adicione sua primeira missão'}
                </Text>
              </View>
            </View>

            <View style={styles.acoesRapidas}>
              <TouchableOpacity
                style={styles.botaoPerfil}
                onPress={() => navigation.navigate('Perfil')}
              >
                <Text style={styles.iconeAcao}>🧽</Text>
                <Text style={styles.textoPerfil}>Meu perfil</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoRapido}
                onPress={() => navigation.navigate('Cadastro')}
              >
                <Text style={styles.iconeAcao}>⭐</Text>
                <Text style={styles.textoRapido}>Nova missão</Text>
              </TouchableOpacity>
            </View>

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
  resumo: {
    backgroundColor: '#FFF8CC', borderRadius: 15, padding: 16, marginBottom: 12,
    borderWidth: 2, borderColor: '#F5C542', flexDirection: 'row', alignItems: 'center'
  },
  resumoItem: { width: 74, alignItems: 'center' },
  resumoNumero: { color: '#075985', fontSize: 30, fontWeight: 'bold' },
  resumoLegenda: { color: '#39718A', fontSize: 12, marginTop: 2 },
  resumoDivisor: { width: 2, height: 52, backgroundColor: '#E6C86A', marginHorizontal: 12 },
  resumoObjetivo: { flex: 1 },
  resumoRotulo: { color: '#39718A', fontSize: 10, fontWeight: 'bold', marginBottom: 5 },
  resumoTexto: { color: '#075985', fontSize: 14, fontWeight: 'bold' },
  acoesRapidas: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  botaoPerfil: {
    flex: 1, backgroundColor: '#FFFFFF', padding: 12, borderRadius: 15,
    alignItems: 'center', borderWidth: 2, borderColor: '#65CDE5'
  },
  botaoRapido: {
    flex: 1, backgroundColor: '#F5C542', padding: 12, borderRadius: 15,
    alignItems: 'center', borderWidth: 2, borderColor: '#E6A817'
  },
  iconeAcao: { fontSize: 19, marginBottom: 4 },
  textoPerfil: { fontSize: 13, fontWeight: 'bold', color: '#075985' },
  textoRapido: { fontSize: 13, fontWeight: 'bold', color: '#174B66' },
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
