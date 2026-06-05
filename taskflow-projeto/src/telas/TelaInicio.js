import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Botao from '../componentes/Botao';
import Cabecalho from '../componentes/Cabecalho';
import CardMenu from '../componentes/CardMenu';

export default function TelaInicio({ usuario, tarefas, mudarTela, sair }) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;
  const pendentes = total - concluidas;

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo={`Olá, ${usuario}!`}
        subtitulo="Escolha uma opção abaixo para usar o aplicativo."
      />

      <View style={estilos.resumo}>
        <Text style={estilos.numero}>{total}</Text>
        <Text style={estilos.textoResumo}>tarefas cadastradas</Text>
        <Text style={estilos.detalhe}>{pendentes} pendentes · {concluidas} concluídas</Text>
      </View>

      <CardMenu
        titulo="Minhas tarefas"
        descricao="Ver, pesquisar, concluir ou apagar tarefas."
        onPress={() => mudarTela('tarefas')}
      />

      <CardMenu
        titulo="Nova tarefa"
        descricao="Cadastrar uma nova tarefa na lista."
        onPress={() => mudarTela('nova')}
      />

      <CardMenu
        titulo="Sobre o projeto"
        descricao="Entender o problema, a solução e as funções do app."
        onPress={() => mudarTela('sobre')}
      />

      <Botao texto="Sair" tipo="secundario" onPress={sair} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 22,
  },
  resumo: {
    backgroundColor: '#dbeafe',
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
  },
  numero: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1d4ed8',
  },
  textoResumo: {
    fontSize: 16,
    color: '#1e3a8a',
    fontWeight: 'bold',
  },
  detalhe: {
    color: '#334155',
    marginTop: 5,
  },
});
