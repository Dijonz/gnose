import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
// Usaremos o Feather para os ícones de olho e checkbox (quadrado)
import Icon from 'react-native-vector-icons/Feather';

// Cores baseadas no wireframe
const COLORS = {
  primary: '#7B42F6', // O roxo principal dos botões
  primaryLight: '#DCD0FF', // A borda roxa clara do botão "Criar Conta"
  white: '#FFFFFF',
  black: '#000000',
  textDark: '#333333',
  textLight: '#777777',
  placeholder: '#AAAAAA',
  inputBorder: '#DDDDDD',
  logoBorder: '#E0E0E0',
  background: '#FFFFFF',
};

const { width } = Dimensions.get('window');

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* 1. Placeholder do Logo */}
        <View style={styles.logoPlaceholder} />

        {/* 2. Título */}
        <Text style={styles.title}>Login</Text>

        {/* 3. Input de E-mail */}
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor={COLORS.placeholder}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* 4. Input de Senha */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Senha"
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

        {/* 5. Link "Esqueci minha senha?" */}
        <TouchableOpacity style={styles.forgotPasswordButton}>
          <Text style={styles.forgotPasswordText}>Esqueci minha senha?</Text>
        </TouchableOpacity>

        {/* 6. Checkbox "Lembrar Senha e E-mail" */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setRememberMe(!rememberMe)}>
          <Icon
            name={rememberMe ? 'check-square' : 'square'}
            size={24}
            color={rememberMe ? COLORS.primary : COLORS.textLight}
          />
          <Text style={styles.checkboxLabel}>Lembrar Senha e E-mail</Text>
        </TouchableOpacity>

        {/* 7. Botão "Entrar" */}
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Entrar</Text>
        </TouchableOpacity>

        {/* 8. Texto "Ainda não é cadastrado?" */}
        <Text style={styles.signupPrompt}>Ainda não é cadastrado?</Text>

        {/* 9. Botão "Criar Conta" */}
        <TouchableOpacity style={styles.signupButton}>
          <Text style={styles.signupButtonText}>Criar Conta</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },container: {
    flex: 1,
    // REMOVA A LINHA ABAIXO:
    // alignItems: 'center', 
    justifyContent: 'center',
    paddingHorizontal: 35,
  },
  logoPlaceholder: {
    width: 150,
    height: 150,
    borderWidth: 2,
    borderColor: COLORS.logoBorder,
    borderRadius: 8,
    marginBottom: 40,
    //alignSelf: 'center', // <-- ADICIONE ISSO
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 30,
    // Não precisa de 'width: 100%' ou 'alignSelf', 
    // ele já vai alinhar à esquerda por padrão.
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: COLORS.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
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
    marginBottom: 10,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textDark,
  },
  eyeIcon: {
    padding: 5,
  },
  forgotPasswordButton: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 25,
  },
  checkboxLabel: {
    marginLeft: 10,
    fontSize: 14,
    color: COLORS.textLight,
  },
  loginButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  loginButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
signupPrompt: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 10,
    textAlign: 'center', // <-- ADICIONE ISSO
  },
  signupButton: {
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },
  signupButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LoginScreen;