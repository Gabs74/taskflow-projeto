import React, { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

import TelaLogin from './src/telas/TelaLogin';
import TelaInicio from './src/telas/TelaInicio';
import TelaTarefas from './src/telas/TelaTarefas';
import TelaNovaTarefa from './src/telas/TelaNovaTarefa';
import TelaSobre from './src/telas/TelaSobre';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('login');
  const [usuario, setUsuario] = useState('');
const [tarefas, setTarefas] = useState([
  {
    id: 1,
    titulo: 'Beber água',
    descricao: 'Lembrar de tomar água durante o dia.',
    concluida: false,
  },
  {
    id: 2,
    titulo: 'Entregar atividade da faculdade',
    descricao: 'Conferir se a atividade foi finalizada e enviada no prazo.',
    concluida: false,
  },
  {
    id: 3,
    titulo: 'Passear com o cachorro',
    descricao: 'Separar um horário para sair e passear com o cachorro.',
    concluida: false,
  },
]);

  function entrar(nomeDigitado) {
    if (nomeDigitado.trim() === '') {
      setUsuario('Aluno');
    } else {
      setUsuario(nomeDigitado);
    }
    setTelaAtual('inicio');
  }

  function sair() {
    setUsuario('');
    setTelaAtual('login');
  }

  function adicionarTarefa(novaTarefa) {
    const tarefaCriada = {
      id: Date.now(),
      titulo: novaTarefa.titulo,
      descricao: novaTarefa.descricao,
      concluida: false,
    };

    setTarefas([tarefaCriada, ...tarefas]);
    setTelaAtual('tarefas');
  }

  function alternarConclusao(id) {
    const listaAtualizada = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida };
      }
      return tarefa;
    });

    setTarefas(listaAtualizada);
  }

  function apagarTarefa(id) {
    const listaAtualizada = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(listaAtualizada);
  }

  return (
    <SafeAreaView style={estilos.container}>
      {telaAtual === 'login' && <TelaLogin entrar={entrar} />}

      {telaAtual === 'inicio' && (
        <TelaInicio
          usuario={usuario}
          tarefas={tarefas}
          mudarTela={setTelaAtual}
          sair={sair}
        />
      )}

      {telaAtual === 'tarefas' && (
        <TelaTarefas
          tarefas={tarefas}
          mudarTela={setTelaAtual}
          alternarConclusao={alternarConclusao}
          apagarTarefa={apagarTarefa}
        />
      )}

      {telaAtual === 'nova' && (
        <TelaNovaTarefa
          mudarTela={setTelaAtual}
          adicionarTarefa={adicionarTarefa}
        />
      )}

      {telaAtual === 'sobre' && <TelaSobre mudarTela={setTelaAtual} />}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
});
