/**
 * HomeScreen.tsx
 *
 * Esta é a tela inicial (Homepage) do aplicativo, pós-login.
 * * Dependências necessárias (além do React Native):
 * - react-native-vector-icons
 * * Para instalar:
 * npm install react-native-vector-icons
 * npm install -D @types/react-native-vector-icons
 * * (Esta tela usa ícones do Feather e do Ionicons)
 */

import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
// Importando de duas bibliotecas de ícones
import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';

// Cores baseadas no wireframe (mesma paleta)
const COLORS = {
  primary: '#7B42F6',
  white: '#FFFFFF',
  textDark: '#333333',
  textLight: '#555555', // Um pouco mais escuro para o "Bem Vindo(a)"
  inputBorder: '#DDDDDD',
  background: '#FFFFFF',
  danger: '#E53935', // Vermelho para o botão "Sair"
  iconColor: '#4A4A4A',
};

const HomeScreen = () => {
  // Funções "placeholder" para navegação
  const handleProfile = () => {
    console.log('Navegar para Perfil');
  };

  const handleSettings = () => {
    console.log('Navegar para Configurações');
  };

  const handleWallets = () => {
    console.log('Navegar para Minhas Carteiras');
  };

  const handleAssets = () => {
    console.log('Navegar para Visualização de Ativos');
  };

  const handleLogout = () => {
    console.log('Executar Logout');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* 1. Cabeçalho */}
        <View style={styles.header}>
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>Bem Vindo(a),</Text>
            <Text style={styles.userName}>Matheus</Text>
          </View>
          <View style={styles.iconsContainer}>
            <TouchableOpacity onPress={handleProfile} style={styles.iconButton}>
              <FeatherIcon name="user" size={26} color={COLORS.iconColor} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSettings} style={styles.iconButton}>
              <FeatherIcon
                name="settings"
                size={26}
                color={COLORS.iconColor}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. Menu Principal */}
        <View style={styles.mainContent}>
          {/* Botão Minhas Carteiras */}
          <TouchableOpacity style={styles.menuButton} onPress={handleWallets}>
            <IonIcon
              name="wallet"
              size={40}
              color={COLORS.iconColor}
              style={styles.menuIcon}
            />
            <Text style={styles.menuButtonText}>Minhas Carteiras</Text>
          </TouchableOpacity>

          {/* Botão Visualização de Ativos */}
          <TouchableOpacity style={styles.menuButton} onPress={handleAssets}>
            {/* O ícone "stats-chart" do Ionicons é o mais próximo */}
            <IonIcon
              name="stats-chart"
              size={40}
              color={COLORS.iconColor}
              style={styles.menuIcon}
            />
            <Text style={styles.menuButtonText}>Visualização de Ativos</Text>
          </TouchableOpacity>
        </View>

        {/* 3. Botão Sair (Rodapé) */}
        <View style={styles.footer}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Text style={styles.logoutButtonText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start', // Alinha texto no topo com ícones
    marginBottom: 50,
  },
  welcomeContainer: {
    // Ocupa o espaço disponível
  },
  welcomeText: {
    fontSize: 22,
    color: COLORS.textLight,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  iconsContainer: {
    // Alinha os ícones verticalmente
  },
  iconButton: {
    padding: 5,
    marginBottom: 10, // Espaço entre os ícones
  },
  mainContent: {
    flex: 1, // Ocupa o espaço central
    justifyContent: 'center', // Centraliza os botões verticalmente
  },
  menuButton: {
    width: '100%',
    height: 100,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 25,
    marginBottom: 20,
    backgroundColor: COLORS.white, // Fundo branco
  },
  menuIcon: {
    marginRight: 25,
  },
  menuButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.textDark,
  },
  footer: {
    // Ocupa o espaço no rodapé
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  logoutButton: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  logoutButtonText: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: '500',
  },
});

export default HomeScreen;