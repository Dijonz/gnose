/**
 * WalletScreen.tsx
 *
 * Esta é a tela de "Minhas Carteiras", que exibe um carrossel horizontal.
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
  FlatList,
  Dimensions,
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';

// Cores baseadas no wireframe (mesma paleta)
const COLORS = {
  primary: '#7B42F6',
  white: '#FFFFFF',
  textDark: '#333333',
  textLight: '#555555',
  placeholder: '#AAAAAA',
  inputBorder: '#DDDDDD',
  background: '#F8F8F8', // Um fundo levemente cinza
  link: '#007AFF', // Azul para os ícones de seta
};

// Dados fictícios para o carrossel
const DUMMY_WALLETS = [
  {
    id: '1',
    name: 'Cripto & Dólar',
    value: '20231,32',
    riskValue: '3902,00',
    confidence: '72%',
    volatility: '0.03%',
    lastUpdate: 'Hoje',
  },
  {
    id: '2',
    name: 'Ações BR',
    value: '15042,10',
    riskValue: '2100,00',
    confidence: '80%',
    volatility: '0.01%',
    lastUpdate: 'Ontem',
  },
  {
    id: '3',
    name: 'Fundos Imobiliários',
    value: '30122,00',
    riskValue: '1500,00',
    confidence: '90%',
    volatility: '0.005%',
    lastUpdate: 'Hoje',
  },
];

// Pega a largura da tela para dimensionar os cards
const { width } = Dimensions.get('window');
// O card ocupará 80% da tela
const CARD_WIDTH = width * 0.8;
// Espaço nas laterais para centralizar o card (20% / 2)
const CARD_SPACING = width * 0.1;

const WalletScreen = () => {
  const [search, setSearch] = useState('');

  const handleGoBack = () => {
    console.log('Navegar para trás');
  };

  const handleCreateWallet = () => {
    console.log('Navegar para Criar Nova Carteira');
  };

  // Componente que renderiza cada card no FlatList
  const renderWalletCard = ({ item }: { item: (typeof DUMMY_WALLETS)[0] }) => (
    <View style={styles.card}>
      {/* Seção 1: Título */}
      <View style={styles.cardSection}>
        <Text style={styles.cardTitle}>{item.name}</Text>
      </View>

      {/* Seção 2: Valor Principal */}
      <View style={styles.cardSection}>
        <Text style={styles.cardValue}>
          R$: {item.value}{' '}
          <FeatherIcon name="arrow-right" size={24} color={COLORS.link} />
        </Text>
      </View>

      {/* Seção 3: Detalhes */}
      <View style={styles.cardSection}>
        <Text style={styles.cardDetail}>
          Valor em Risco: <Text style={styles.cardDetailValue}>R$: {item.riskValue}</Text>{' '}
          <FeatherIcon name="arrow-right" size={14} color={COLORS.link} />
        </Text>
        <Text style={styles.cardDetail}>
          Nível de Confiança: <Text style={styles.cardDetailValue}>{item.confidence}</Text>{' '}
          <FeatherIcon name="arrow-right" size={14} color={COLORS.link} />
        </Text>
      </View>

      {/* Seção 4: Rodapé do Card */}
      <View style={styles.cardFooter}>
        <Text style={styles.cardFooterText}>
          Volatilidade diária: {item.volatility}
        </Text>
        <Text style={styles.cardFooterText}>
          Última Atualização: {item.lastUpdate}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* 1. Cabeçalho */}
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <FeatherIcon name="arrow-left" size={28} color={COLORS.textDark} />
        </TouchableOpacity>

        {/* 2. Título */}
        <Text style={styles.title}>Carteiras</Text>

        {/* 3. Busca */}
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar por nome..."
          placeholderTextColor={COLORS.placeholder}
          value={search}
          onChangeText={setSearch}
        />

        {/* 4. Carrossel (View principal que cresce) */}
        <View style={styles.carouselArea}>
          <View style={styles.carouselContainer}>
            <IonIcon
              name="chevron-back"
              size={30}
              color={COLORS.placeholder}
            />
            <FlatList
              data={DUMMY_WALLETS}
              renderItem={renderWalletCard}
              keyExtractor={item => item.id}
              horizontal // A mágica acontece aqui!
              showsHorizontalScrollIndicator={false}
              // Configurações para "snap" (parar) em cada card
              decelerationRate="fast"
              snapToAlignment="start"
              snapToInterval={CARD_WIDTH + 10} // Largura do card + margem
              // Adiciona padding para o primeiro e último item centralizarem
              contentContainerStyle={styles.flatListContainer}
              style={styles.flatList}
            />
            <IonIcon
              name="chevron-forward"
              size={30}
              color={COLORS.placeholder}
            />
          </View>
        </View>

        {/* 5. Botão "Criar Nova Carteira" */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateWallet}>
          <Text style={styles.createButtonText}>Criar Nova Carteira</Text>
        </TouchableOpacity>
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
    paddingVertical: 20,
  },
  backButton: {
    padding: 5,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginTop: 15,
    marginBottom: 20,
  },
  searchInput: {
    width: '100%',
    height: 45,
    borderColor: COLORS.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    color: COLORS.textDark,
    backgroundColor: COLORS.white,
  },
  // --- Carrossel ---
  carouselArea: {
    flex: 1, // Ocupa o espaço disponível, empurrando o botão para baixo
    justifyContent: 'center', // Centraliza o carrossel verticalmente
  },
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  flatList: {
    height: 350, // Altura fixa para o carrossel
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: CARD_WIDTH,
  },
  flatListContainer: {
    // Padding horizontal para centralizar o primeiro e último card
    paddingHorizontal: CARD_SPACING - 5, // 5 é a margem do card
  },
  // --- Card da Carteira ---
  card: {
    width: CARD_WIDTH,
    height: 330, // Um pouco menor que o FlatList
    borderWidth: 2,
    borderColor: COLORS.inputBorder,
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 20,
    marginHorizontal: 5, // Pequena margem entre os cards
    backgroundColor: COLORS.white,
    justifyContent: 'space-between', // Distribui o espaço
  },
  cardSection: {
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  cardFooter: {
    paddingBottom: 0,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textDark,
    alignItems: 'center',
  },
  cardDetail: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 8,
    alignItems: 'center',
  },
  cardDetailValue: {
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  cardFooterText: {
    fontSize: 12,
    color: COLORS.placeholder,
    marginTop: 4,
  },
  // --- Botão Criar ---
  createButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20, // Espaço acima do botão
  },
  createButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WalletScreen;