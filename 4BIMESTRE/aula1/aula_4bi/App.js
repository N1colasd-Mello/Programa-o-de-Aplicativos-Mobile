
import React, { useState } from 'react';
import { Alert } from 'react-native';

import StackNavigation from './navigator/StackNavigation';

// APLICATIVO PRINCIPAL
export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: '1', nome: 'Trabalhar no Siri Cascudo' },
    { id: '2', nome: 'Brincar com o Patrick' },
    { id: '3', nome: 'Caçar águas-vivas' },
    { id: '4', nome: 'Aprender a dirigir com a Sra. Puff' },
    { id: '5', nome: 'Visitar o balde de Lula Molusco' },
    { id: '6', nome: 'Fazer hambúrguer de siri perfeito' },
    { id: '7', nome: 'Cuidar do Gary' },
    { id: '8', nome: 'Explorar a Cidade de Concha' },
    { id: '9', nome: 'Proteger o segredo da fórmula' },
    { id: '10', nome: 'Treinar karatê com Sandy' },
    { id: '11', nome: 'Limpar a casa de anêmonas' },
    { id: '12', nome: 'Organizar as bolhas do dia' }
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