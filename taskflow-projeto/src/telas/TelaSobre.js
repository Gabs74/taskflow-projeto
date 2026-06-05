import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import Botao from '../componentes/Botao';
import Cabecalho from '../componentes/Cabecalho';
import { informacoesProjeto } from '../dados/informacoesProjeto';

export default function TelaSobre({ mudarTela }) {
  return (
    <ScrollView style={estilos.tela}>
      <Cabecalho
        titulo="Sobre o projeto"
        subtitulo="Informações básicas usadas na documentação."
      />

      <View style={estilos.card}>
        <Text style={estilos.titulo}>Problema real</Text>
        <Text style={estilos.texto}>{informacoesProjeto.problema}</Text>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.titulo}>Solucao proposta</Text>
        <Text style={estilos.texto}>{informacoesProjeto.solucao}</Text>
      </View>

      <View style={estilos.card}>
        <Text style={estilos.titulo}>Funcionalidades</Text>
        {informacoesProjeto.funcionalidades.map((item) => (
          <Text key={item} style={estilos.item}>• {item}</Text>
        ))}
      </View>

      <Botao texto="Voltar para início" tipo="secundario" onPress={() => mudarTela('inicio')} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 22,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  titulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 6,
  },
  texto: {
    color: '#475569',
    lineHeight: 21,
  },
  item: {
    color: '#475569',
    marginBottom: 5,
  },
});
