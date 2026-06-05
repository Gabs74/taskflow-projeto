import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

import Botao from '../componentes/Botao';
import Cabecalho from '../componentes/Cabecalho';

export default function TelaTarefas({ tarefas, mudarTela, alternarConclusao, apagarTarefa }) {
  const [pesquisa, setPesquisa] = useState('');

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    const texto = pesquisa.toLowerCase();
    return tarefa.titulo.toLowerCase().includes(texto) || tarefa.descricao.toLowerCase().includes(texto);
  });

  function renderizarTarefa({ item }) {
    return (
      <View style={estilos.card}>
        <Text style={[estilos.tituloTarefa, item.concluida && estilos.concluida]}>
          {item.titulo}
        </Text>
        <Text style={estilos.descricao}>{item.descricao}</Text>

        <View style={estilos.linhaBotoes}>
          <TouchableOpacity style={estilos.botaoPequeno} onPress={() => alternarConclusao(item.id)}>
            <Text style={estilos.textoPequeno}>{item.concluida ? 'Reabrir' : 'Concluir'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[estilos.botaoPequeno, estilos.botaoApagar]} onPress={() => apagarTarefa(item.id)}>
            <Text style={estilos.textoPequeno}>Apagar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo="Minhas tarefas"
        subtitulo="Pesquise, conclua ou apague uma tarefa."
      />

      <TextInput
        style={estilos.input}
        placeholder="Pesquisar tarefa..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderizarTarefa}
        ListEmptyComponent={<Text style={estilos.vazio}>Nenhuma tarefa encontrada.</Text>}
      />

      <Botao texto="Cadastrar nova tarefa" onPress={() => mudarTela('nova')} />
      <Botao texto="Voltar para início" tipo="secundario" onPress={() => mudarTela('inicio')} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 22,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  tituloTarefa: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  concluida: {
    textDecorationLine: 'line-through',
    color: '#16a34a',
  },
  descricao: {
    color: '#64748b',
    marginTop: 4,
  },
  linhaBotoes: {
    flexDirection: 'row',
    marginTop: 12,
  },
  botaoPequeno: {
    backgroundColor: '#2563eb',
    padding: 10,
    borderRadius: 8,
    marginRight: 8,
  },
  botaoApagar: {
    backgroundColor: '#dc2626',
  },
  textoPequeno: {
    color: '#fff',
    fontWeight: 'bold',
  },
  vazio: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 20,
  },
});
