import React from "react";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import Login from "./Login";


type CadastroProps = {
    voltarParaLogin: (nome?: string) => void; // Aceita parâmetro opcional
};

function Cadastro({ voltarParaLogin }: CadastroProps) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagemSucesso, setMensagemSucesso] = useState('');

    const cadastrar = () => {
        // VALIDAÇÃO
        if (!nome.trim() || !email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha todos os campos');
            return;
        }

        console.log('Dados cadastrados:', { nome, email, senha });
        setMensagemSucesso('Cadastro realizado com sucesso!');
        
        // Passa o nome para o App antes de voltar
        voltarParaLogin(nome);
        
        setNome('');
        setEmail('');
        setSenha('');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>💜APP BIA💜</Text>
            <Text style={styles.subtitulo}>Cadastro</Text>
            <TextInput
                style={styles.input}
                placeholder="Nome"
                placeholderTextColor="#A78BFA"
                value={nome}
                onChangeText={setNome}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#A78BFA"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#A78BFA"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            <View style={styles.botao}>
                <Button title="Cadastrar" onPress={cadastrar} color="#8B5CF6" />
            </View>
            <View style={styles.botao}>
                <Button title="Voltar para Login" onPress={() => voltarParaLogin()} color="#A78BFA" />
            </View>
            {mensagemSucesso ? (
                <Text style={styles.mensagemSucesso}>{mensagemSucesso}</Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#EDE9FE',
    },
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#5B21B6',
        textAlign: 'center',
        letterSpacing: 2,
    },
    input: {
        width: '100%',
        borderWidth: 2,
        borderColor: '#C4B5FD',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        fontSize: 16,
        color: '#5B21B6',
    },
    botao: {
        width: '95%',
        marginTop: 10,
        borderRadius: 9,
        overflow: 'hidden',
    },
    mensagemSucesso: {
        marginTop: 20,
        color: '#7C3AED',
        fontWeight: '600',
        fontSize: 16,
        backgroundColor: '#DDD6FE',
        padding: 12,
        borderRadius: 20,
        width: '100%',
        textAlign: 'center',
    },
    subtitulo: {
      fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#5B21B6', // Roxo bem escuro
        textAlign: 'center',
        letterSpacing: 2,
    }
});

export default Cadastro;