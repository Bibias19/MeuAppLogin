import React from "react";
import { useState } from "react";
import { SafeAreaView, StyleSheet } from "react-native";
import Login from "./Login";
import Cadastro from "./Cadastro";

function App() {
  const [telaAtual, setTelaAtual] = useState<'login' | 'cadastro'>('login');
  const [ultimoUsuario, setUltimoUsuario] = useState<string>('');

  const irParaCadastro = () => {
    setTelaAtual('cadastro');
  };

  // CORRIGIDO: Agora aceita parâmetro opcional
  const voltarParaLogin = (nome?: string) => {
    if (nome) {
      setUltimoUsuario(nome);
    }
    setTelaAtual('login');
  };

  return (
    <SafeAreaView style={styles.container}>
      {telaAtual === 'login' ? (
        <Login irParaCadastro={irParaCadastro} ultimoUsuario={ultimoUsuario} />
      ) : (
        <Cadastro voltarParaLogin={voltarParaLogin} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3E8FF',
  },
});

export default App;