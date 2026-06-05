import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Keyboard } from 'react-native';

import Botao from '../componentes/Botao';
import Cabecalho from '../componentes/Cabecalho';

export default function TelaNovaTarefa({ mudarTela, adicionarTarefa }) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [aviso, setAviso] = useState('');

  function salvarTarefa() {
    Keyboard.dismiss();

    if (titulo.trim() === '' || descricao.trim() === '') {
      setAviso('Preencha o título e a descrição da tarefa.');
      return;
    }

    adicionarTarefa({ titulo, descricao });
    setTitulo('');
    setDescricao('');
    setAviso('');
  }

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo="Nova tarefa"
        subtitulo="Preencha os campos para cadastrar uma tarefa."
      />

      <Text style={estilos.rotulo}>Título da tarefa</Text>
      <TextInput
        style={estilos.input}
        placeholder="Ex: Estudar para a prova"
        value={titulo}
        onChangeText={setTitulo}
      />

      <Text style={estilos.rotulo}>Descrição</Text>
      <TextInput
        style={[estilos.input, estilos.areaTexto]}
        placeholder="Digite detalhes da tarefa"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      {aviso ? <Text style={estilos.aviso}>{aviso}</Text> : null}

      <Botao texto="Salvar tarefa" onPress={salvarTarefa} />
      <Botao texto="Voltar" tipo="secundario" onPress={() => mudarTela('inicio')} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 22,
  },
  rotulo: {
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
  },
  areaTexto: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  aviso: {
    marginTop: 10,
    color: '#dc2626',
    fontWeight: 'bold',
  },
});
