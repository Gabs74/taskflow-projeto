import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CardMenu({ titulo, descricao, onPress }) {
  return (
    <TouchableOpacity style={estilos.card} onPress={onPress}>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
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
    color: '#1e293b',
  },
  descricao: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 5,
  },
});
