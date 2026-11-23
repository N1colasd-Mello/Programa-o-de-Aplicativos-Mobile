
import React, { useState } from 'react';
import { Alert } from 'react-native';

import StackNavigation from './navigator/StackNavigation';

// APLICATIVO PRINCIPAL
export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: '1', nome: 'Trabalhar no Siri Cascudo' },
    { id: '2', nome: 'Brincar com o Patrick' },
    { id: '3', nome: 'Caçar águas-vivas' }
  ]);

  // FUNÇÃO PARA ADICIONAR UMA MISSÃO
  function adicionarTarefa(nome) {
    const novaTarefa = {
      id: Date.now().toString(),
      nome: nome
    };

    setTarefas(listaAtual => [
      ...listaAtual,
      novaTarefa
    ]);
  }

  // FUNÇÃO PARA EXCLUIR UMA MISSÃO
  function excluirTarefa(id) {
    Alert.alert(
      'Missão concluída?',
      'Deseja remover esta missão da lista?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Remover',
          onPress: () => {
            setTarefas(listaAtual =>
              listaAtual.filter(
                tarefa => tarefa.id !== id
              )
            );
          }
        }
      ]
    );
  }

  return (
    <StackNavigation
      tarefas={tarefas}
      adicionarTarefa={adicionarTarefa}
      excluirTarefa={excluirTarefa}
    />
  );
}