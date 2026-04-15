import React from "react";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

type LoginProps = {
    irParaCadastro: () => void;
    ultimoUsuario?: string;
};


function Login({ irParaCadastro, ultimoUsuario }: LoginProps) {

    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mensagem, setMensagem] = useState('');

    const entrar = () => {
        if (!email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha todos os campos');
            return;
        }
        console.log('Tentando login com:', { email, senha });
        Alert.alert('Login', 'Login realizado com sucesso!');
        setMensagem(`Bem-vindo(a)! login realizado com o email: ${email}`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>💜APP BIA💜</Text>
            <Text style={styles.subtitulo}>Login</Text>
            
            {ultimoUsuario ? (
                <Text style={styles.ultimoUsuario}>Último usuário cadastrado: {ultimoUsuario}</Text>
            ) : null}
            
            <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#9C89B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#9C89B8"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />
            <View style={styles.botao}>
                <Button title="Entrar" onPress={entrar} color="#7B2CBF" />
            </View>
            <View style={styles.botao}>
                <Button title="Ir para Cadastro" onPress={irParaCadastro} color="#9D4EDD" />
            </View>
            {mensagem ? <Text style={styles.mensagem}>{mensagem}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F3E8FF', // Roxo bem clarinho
    },
    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#4A0E78', // Roxo bem escuro
        textAlign: 'center',
        letterSpacing: 2,
    },
    ultimoUsuario: {
        fontSize: 14,
        color: '#6B21A8', // Roxo médio
        marginBottom: 20,
        fontStyle: 'italic',
        textAlign: 'center',
        backgroundColor: '#E9D5FF',
        padding: 10,
        borderRadius: 20,
        width: '100%',
    },
    input: {
        width: '100%',
        borderWidth: 2,
        borderColor: '#D8B4FE', // Roxo claro
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        backgroundColor: '#FFFFFF',
        fontSize: 16,
        color: '#4A0E78',
    },
    botao: {
        width: '95%',
        marginTop: 10,
        borderRadius: 9,
        overflow: 'hidden',
    },
    mensagem: {
        marginTop: 20,
        textAlign: 'center',
        color: '#6B21A8', // Roxo médio
        fontWeight: '600',
        fontSize: 16,
    },
    subtitulo: {
      fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 24,
        color: '#4A0E78', // Roxo bem escuro
        textAlign: 'center',
        letterSpacing: 2,
    }
});

export default Login;