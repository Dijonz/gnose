/**
 * WalletDetailScreen.tsx
 *
 * Esta é a tela de "Visão Geral" de uma carteira específica.
 * Inclui um menu de abas e um gráfico de barras simulado.
 * * Dependências necessárias (além do React Native):
 * - react-native-vector-icons (Feather e Ionicons)
 * * Para instalar:
 * npm install react-native-vector-icons
 * npm install -D @types/react-native-vector-icons
 */

import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  FlatList,
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons';

// Cores baseadas no wireframe (com adições)
const COLORS = {
  primary: '#7B42F6', // O roxo principal
  danger: '#E53935', // O vermelho do botão "Excluir"
  link: '#007AFF', // Azul para os ícones de seta
  successDark: '#388E3C', // Verde para a seta "para cima"
  white: '#FFFFFF',
  textDark: '#333333',
  textLight: '#555555',
  placeholder: '#AAAAAA',
  background: '#FFFFFF',
  chartBar: '#4A4A4A', // Cor das barras do gráfico
  inputBorder: '#DDDDDD',
};

type TabName = 'Visão Geral' | 'Notícias' | 'Detalhes';

// Dados fictícios para o gráfico de barras (alturas em porcentagem)
const DUMMY_CHART_DATA = [80, 60, 40, 70, 50];
const DUMMY_CHART_DATA_2 = [70, 90, 50, 80, 60];
const MAX_CHART_HEIGHT = 150; // Altura máxima em pixels para o gráfico

// Dados fictícios para a aba de notícias
const DUMMY_NEWS = [
  {
    id: '1',
    title: 'Análise de Risco: Criptomoedas mostram alta volatilidade',
    source: 'Valor Investe',
    time: 'Há 2 horas',
  },
  {
    id: '2',
    title: 'Dólar fecha em queda; mercado reage a dados de inflação',
    source: 'Infomoney',
    time: 'Há 5 horas',
  },
  {
    id: '3',
    title: 'Como o Nível de Confiança afeta seus investimentos',
    source: 'Seu Dinheiro',
    time: 'Ontem',
  },
];

const WalletDetailScreen = () => {
  const [activeTab, setActiveTab] = useState<TabName>('Visão Geral');

  const handleGoBack = () => {
    console.log('Navegar para trás');
  };

  const handleDeleteWallet = () => {
    console.log('Excluir Carteira');
  };

  const handleDistributionTable = () => {
    console.log('Ver Tabela de Distribuição');
  };

  // --- COMPONENTES DE ABAS ---

  // Aba 1: Visão Geral
  const renderOverviewTab = () => (
    <>
      <View style={styles.valueRow}>
        <Text style={styles.valueText}>R$: 20231,32</Text>
        <FeatherIcon name="arrow-right" size={28} color={COLORS.link} />
      </View>
      <Text style={styles.infoText}>
        Valor em Risco: <Text style={styles.infoValue}>R$: 3902,00</Text>
      </Text>
      <Text style={styles.infoText}>
        Nível de Confiança: <Text style={styles.infoValue}>72%</Text>
      </Text>

      <View style={styles.chartContainer}>
        {DUMMY_CHART_DATA.map((value, index) => (
          <View
            key={index}
            style={[
              styles.chartBar,
              { height: (value / 100) * MAX_CHART_HEIGHT },
            ]}
          />
        ))}
      </View>

      <View style={styles.statsRow}>
        <Text style={styles.infoText}>
          Volatilidade diária: <Text style={styles.infoValue}>0.03%</Text>
        </Text>
        <FeatherIcon
          name="arrow-right"
          size={16}
          color={COLORS.link}
          style={{ marginLeft: 5 }}
        />
      </View>
      <Text style={styles.infoText}>
        Máxima Queda: <Text style={styles.infoValue}>32.3% - 22/03/2025</Text>
      </Text>
      <Text style={styles.timestamp}>Última Atualização: Hoje</Text>
    </>
  );

  // Aba 2: Notícias
  const renderNewsItem = ({
    item,
  }: {
    item: (typeof DUMMY_NEWS)[0];
  }) => (
    <TouchableOpacity style={styles.newsItemContainer}>
      <Text style={styles.newsTitle}>{item.title}</Text>
      <View style={styles.newsFooter}>
        <Text style={styles.newsSource}>{item.source}</Text>
        <Text style={styles.newsTime}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderNewsTab = () => (
    <FlatList
      data={DUMMY_NEWS}
      renderItem={renderNewsItem}
      keyExtractor={item => item.id}
      scrollEnabled={false} // O ScrollView principal já cuida da rolagem
    />
  );

  // Aba 3: Detalhes
  const renderDetailsTab = () => (
    <>
      {/* Gráficos Gêmeos */}
      <View style={styles.chartsRow}>
        <View style={styles.chartGroup}>
          <View style={[styles.chartContainer, styles.smallChart]}>
            {DUMMY_CHART_DATA.map((value, index) => (
              <View
                key={index}
                style={[
                  styles.chartBar,
                  styles.smallChartBar,
                  { height: (value / 100) * (MAX_CHART_HEIGHT * 0.8) }, // 80% da altura
                ]}
              />
            ))}
          </View>
          <Text style={styles.chartLabel}>Volatilidade</Text>
        </View>

        <View style={styles.chartGroup}>
          <View style={[styles.chartContainer, styles.smallChart]}>
            {DUMMY_CHART_DATA_2.map((value, index) => (
              <View
                key={index}
                style={[
                  styles.chartBar,
                  styles.smallChartBar,
                  { height: (value / 100) * (MAX_CHART_HEIGHT * 0.8) },
                ]}
              />
            ))}
          </View>
          <Text style={styles.chartLabel}>Correlação</Text>
        </View>
      </View>

      {/* Timestamp */}
      <Text style={[styles.timestamp, { marginTop: 0 }]}>
        Última Atualização: Hoje
      </Text>

      {/* Lista de Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <Text style={styles.infoText}>Volatilidade diária: 0.03%</Text>
          <FeatherIcon name="arrow-right" size={18} color={COLORS.link} />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.infoText}>Sharpe Ratio: 3.3%</Text>
          <FeatherIcon name="arrow-down" size={18} color={COLORS.danger} />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.infoText}>Kurtosis: 11.3</Text>
          <FeatherIcon name="arrow-up" size={18} color={COLORS.successDark} />
        </View>
        <View style={styles.statRow}>
          <Text style={styles.infoText}>Máxima Queda: 32.3% - 22/03/2025</Text>
        </View>
      </View>

      {/* Botão Ver Tabela */}
      <TouchableOpacity
        style={styles.mainButton}
        onPress={handleDistributionTable}>
        <Text style={styles.mainButtonText}>Ver Tabela de Distribuição</Text>
      </TouchableOpacity>
    </>
  );

  // --- RENDERIZAÇÃO PRINCIPAL ---

  // Componente para renderizar a barra de abas
  const renderTabs = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'Visão Geral' && styles.activeTabButton,
        ]}
        onPress={() => setActiveTab('Visão Geral')}>
        <IonIcon
          name="business"
          size={24}
          color={activeTab === 'Visão Geral' ? COLORS.primary : COLORS.placeholder}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'Visão Geral' && styles.activeTabText,
          ]}>
          Visão Geral
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'Notícias' && styles.activeTabButton,
        ]}
        onPress={() => setActiveTab('Notícias')}>
        <IonIcon
          name="newspaper-outline"
          size={24}
          color={activeTab === 'Notícias' ? COLORS.primary : COLORS.placeholder}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'Notícias' && styles.activeTabText,
          ]}>
          Notícias
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.tabButton,
          activeTab === 'Detalhes' && styles.activeTabButton,
        ]}
        onPress={() => setActiveTab('Detalhes')}>
        <FeatherIcon
          name="eye"
          size={24}
          color={activeTab === 'Detalhes' ? COLORS.primary : COLORS.placeholder}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'Detalhes' && styles.activeTabText,
          ]}>
          Detalhes
        </Text>
      </TouchableOpacity>
    </View>
  );

  // Escolhe qual conteúdo de aba renderizar
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Visão Geral':
        return renderOverviewTab();
      case 'Notícias':
        return renderNewsTab();
      case 'Detalhes':
        return renderDetailsTab();
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <FeatherIcon name="arrow-left" size={28} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.title}>Cripto & Dólar</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Menu de Abas */}
        {renderTabs()}

        {/* Área de Conteúdo Rolável */}
        <ScrollView style={styles.scrollArea}>
          {renderTabContent()}
        </ScrollView>

        {/* Botão Excluir (Rodapé Fixo) */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDeleteWallet}>
            <Text style={styles.deleteButtonText}>Excluir Carteira</Text>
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
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingHorizontal: 24, // Padding do container
  },
  backButton: {
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary, // Cor roxa no título
  },
  headerSpacer: {
    width: 38, // Mesmo tamanho da área de toque do botão
  },
  // --- Abas ---
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 25,
    paddingHorizontal: 24, // Padding do container
  },
  tabButton: {
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderColor: 'transparent',
  },
  activeTabButton: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.placeholder,
    fontSize: 14,
    marginTop: 4,
  },
  activeTabText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  // --- Conteúdo ---
  scrollArea: {
    flex: 1,
    paddingHorizontal: 24, // Padding do container
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  valueText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginRight: 8,
  },
  infoText: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 5,
  },
  infoValue: {
    fontWeight: 'bold',
    color: COLORS.textDark,
  },
  chartContainer: {
    height: MAX_CHART_HEIGHT,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginVertical: 30,
    paddingHorizontal: 10,
  },
  chartBar: {
    width: 25,
    backgroundColor: COLORS.chartBar,
    borderRadius: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  timestamp: {
    fontSize: 14,
    color: COLORS.placeholder,
    marginTop: 25,
    textAlign: 'center',
    marginBottom: 20,
  },
  // --- Aba de Notícias ---
  newsItemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
    paddingVertical: 15,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.textDark,
    marginBottom: 8,
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  newsSource: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  newsTime: {
    fontSize: 12,
    color: COLORS.placeholder,
  },
  // --- Aba de Detalhes ---
  chartsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -10,
  },
  chartGroup: {
    alignItems: 'center',
    width: '50%',
    paddingHorizontal: 10,
  },
  smallChart: {
    height: MAX_CHART_HEIGHT * 0.8, // Menor
    marginVertical: 15,
  },
  smallChartBar: {
    width: 15, // Barras mais finas
  },
  chartLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textDark,
    marginTop: 5,
  },
  statsContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.inputBorder,
  },
  mainButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 20, // Espaço para rolar antes do footer
  },
  mainButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  // --- Rodapé Fixo ---
  footer: {
    paddingHorizontal: 24, // Padding do container
    paddingTop: 10,
    paddingBottom: 10, // Garante espaço na parte inferior
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: COLORS.background,
  },
  deleteButton: {
    backgroundColor: COLORS.danger,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default WalletDetailScreen;