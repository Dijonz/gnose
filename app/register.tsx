/**
 * SignUpScreen.tsx
 *
 * Esta é a tela de Cadastro de Conta, baseada no wireframe fornecido.
 * * Dependências necessárias (além do React Native):
 * - react-native-vector-icons
 * * Para instalar:
 * npm install react-native-vector-icons
 * npm install -D @types/react-native-vector-icons
 */

import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
// Usaremos o Feather para os ícones de olho, checkbox e seta
import Icon from 'react-native-vector-icons/Feather';

// Cores baseadas no wireframe (mesma paleta da tela de Login)
const COLORS = {
  primary: '#7B42F6', // O roxo principal dos botões
  primaryLight: '#DCD0FF',
  white: '#FFFFFF',
  black: '#000000',
  textDark: '#333333',
  textLight: '#777777',
  placeholder: '#AAAAAA',
  inputBorder: '#DDDDDD',
  background: '#FFFFFF',
};

const SignUpScreen = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Função "placeholder" para navegação

  const handleRegister = () => {
    console.log('Registrar usuário');
  };

  return (
    <SafeAreaView style={styles.safeArea}>'
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
    
        {/* 2. Título */}
        <Text style={styles.title}>Crie sua conta agora mesmo.</Text>

        {/* 3. Formulário */}
        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome"
          placeholderTextColor={COLORS.placeholder}
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor={COLORS.placeholder}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Defina uma senha"
            placeholderTextColor={COLORS.placeholder}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!isPasswordVisible}
          />
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.eyeIcon}>
            <Icon
              name={isPasswordVisible ? 'eye-off' : 'eye'}
              size={22}
              color={COLORS.placeholder}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Repetir Senha</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Repita sua senha"
            placeholderTextColor={COLORS.placeholder}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!isConfirmPasswordVisible}
          />
          <TouchableOpacity
            onPress={() =>
              setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
            }
            style={styles.eyeIcon}>
            <Icon
              name={isConfirmPasswordVisible ? 'eye-off' : 'eye'}
              size={22}
              color={COLORS.placeholder}
            />
          </TouchableOpacity>
        </View>

        {/* 4. Checkbox de Termos */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAcceptedTerms(!acceptedTerms)}>
          <Icon
            name={acceptedTerms ? 'check-square' : 'square'}
            size={24}
            color={acceptedTerms ? COLORS.primary : COLORS.textLight}
          />
          <Text style={styles.checkboxLabel}>Aceito que meus dados...</Text>
        </TouchableOpacity>

        {/* 5. Botão "Criar Cadastro" */}
        <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
          <Text style={styles.registerButtonText}>Criar Cadastro</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 30,
    //paddingVertical: 10, // Espaço para o botão de voltar
    justifyContent: 'center', // Centraliza o conteúdo se a tela for grande

  },
  title: {
    fontSize: 28, // Um pouco menor que o "Login"
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 30,
    marginTop: 60, // Deixa espaço para o botão de voltar
    maxWidth: '80%', // Para quebrar a linha como no design
  },
  label: {
    fontSize: 14,
    color: COLORS.textDark,
    fontWeight: '500',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: COLORS.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20, // Espaço maior entre os campos
    fontSize: 16,
    color: COLORS.textDark,
  },
  passwordContainer: {
    width: '100%',
    height: 50,
    borderColor: COLORS.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textDark,
  },
  eyeIcon: {
    padding: 5,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30, // Espaço antes do botão principal
    marginTop: 10,
  },
  checkboxLabel: {
    marginLeft: 10,
    fontSize: 14,
    color: COLORS.textLight,
  },
  registerButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20, // Espaço inferior
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SignUpScreen;