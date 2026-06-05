import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Botao({ texto, onPress, tipo = 'principal' }) {
  return (
    <TouchableOpacity
      style={[estilos.botao, tipo === 'secundario' && estilos.secundario, tipo === 'perigo' && estilos.perigo]}
      onPress={onPress}
    >
      <Text style={estilos.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  secundario: {
    backgroundColor: '#475569',
  },
  perigo: {
    backgroundColor: '#dc2626',
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
