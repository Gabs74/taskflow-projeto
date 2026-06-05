import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Keyboard } from 'react-native';

import Botao from '../componentes/Botao';
import Cabecalho from '../componentes/Cabecalho';

export default function TelaLogin({ entrar }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  function fazerLogin() {
    Keyboard.dismiss();

    if (email.trim() === '' || senha.trim() === '') {
      setMensagem('Preencha e-mail e senha para continuar.');
      return;
    }

    setMensagem('');
    entrar(nome);
  }

  return (
    <View style={estilos.tela}>
      <Cabecalho
        titulo="TaskFlow"
        subtitulo="Organizador simples de tarefas para alunos."
      />

      <Text style={estilos.rotulo}>Nome</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={estilos.rotulo}>E-mail</Text>
      <TextInput
        style={estilos.input}
        placeholder="exemplo@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <Text style={estilos.rotulo}>Senha</Text>
      <TextInput
        style={estilos.input}
        placeholder="Digite sua senha"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {mensagem ? <Text style={estilos.aviso}>{mensagem}</Text> : null}

      <Botao texto="Entrar" onPress={fazerLogin} />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 22,
    justifyContent: 'center',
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
  aviso: {
    marginTop: 10,
    color: '#dc2626',
    fontWeight: 'bold',
  },
});
