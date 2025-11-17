/**
 * DistributionTableScreen.tsx
 *
 * Esta é a tela que exibe a "Tabela de Distribuição" de uma carteira.
 * * Dependências necessárias (além do React Native):
 * - react-native-vector-icons (Feather)
 * * Para instalar:
 * npm install react-native-vector-icons
 * npm install -D @types/react-native-vector-icons
 */

import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';

// Cores baseadas no wireframe (mesma paleta)
const COLORS = {
  primary: '#7B42F6', // O roxo principal
  white: '#FFFFFF',
  textDark: '#333333',
  textLight: '#555555',
  tableBorder: '#E0E0E0', // Cor da borda da tabela
  background: '#FFFFFF',
};

// Configurações da tabela (você pode ajustar isso)
const TABLE_ROWS = 8;
const TABLE_COLS = 5;

const DistributionTableScreen = () => {
  const handleGoBack = () => {
    console.log('Navegar para trás');
  };

  // Função para renderizar a grade da tabela
  const renderTable = () => {
    // Cria um array de linhas (ex: [0, 1, 2, 3, 4, 5, 6, 7])
    const rows = Array.from(Array(TABLE_ROWS).keys());
    // Cria um array de colunas (ex: [0, 1, 2, 3, 4])
    const cols = Array.from(Array(TABLE_COLS).keys());

    return (
      <View style={styles.tableContainer}>
        {rows.map(row => (
          <View key={`row-${row}`} style={styles.tableRow}>
            {cols.map(col => (
              <View key={`cell-${row}-${col}`} style={styles.tableCell}>
                {/* Aqui você pode adicionar o seu <Text>
                  com o dado real, por exemplo:
                  <Text style={styles.cellText}>{data[row][col]}</Text> 
                */}
              </View>
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.container}>
        {/* 1. Cabeçalho */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
            <FeatherIcon name="arrow-left" size={28} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.title}>Cripto & Dólar</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* 2. Subtítulo */}
        <Text style={styles.subtitle}>Tabela de Distribuição</Text>

        {/* 3. Tabela
          Usamos ScrollView caso a tabela cresça verticalmente 
        */}
        <ScrollView>
          {renderTable()}
        </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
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
  subtitle: {
    fontSize: 20,
    fontWeight: '500',
    color: COLORS.textDark,
    marginBottom: 25,
    textAlign: 'left',
  },
  // --- Estilos da Tabela ---
  tableContainer: {
    borderWidth: 1,
    borderColor: COLORS.tableBorder,
    borderRadius: 8,
    overflow: 'hidden', // Para arredondar as bordas
  },
  tableRow: {
    flexDirection: 'row',
    // Adiciona borda inferior em todas, menos a última
    borderBottomWidth: 1,
    borderBottomColor: COLORS.tableBorder,
  },
  tableCell: {
    flex: 1, // Divide o espaço igualmente
    height: 50, // Altura da célula
    // Adiciona borda direita em todas, menos a última
    borderRightWidth: 1,
    borderRightColor: COLORS.tableBorder,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
  cellText: {
    fontSize: 14,
    color: COLORS.textDark,
  },
});

export default DistributionTableScreen;