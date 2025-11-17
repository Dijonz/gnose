/**
 * CreateWalletScreen.tsx
 *
 * Esta é a tela de criação de uma nova carteira.
 * * Dependências necessárias (além do React Native):
 * - react-native-vector-icons (Feather e Ionicons)
 * - @react-native-community/slider
 * * Para instalar:
 * npm install react-native-vector-icons @react-native-community/slider
 * npm install -D @types/react-native-vector-icons
 * * (Lembre-se de linkar se não for Expo)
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
} from 'react-native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import IonIcon from 'react-native-vector-icons/Ionicons'; // Para o ícone do picker
import Slider from '@react-native-community/slider';

// Cores baseadas no wireframe (adicionando a nova cor verde)
const COLORS = {
  primary: '#7B42F6',
  success: '#00796B', // O verde/teal do novo botão
  white: '#FFFFFF',
  textDark: '#333333',
  textLight: '#555555',
  placeholder: '#AAAAAA',
  inputBorder: '#DDDDDD',
  background: '#FFFFFF',
  sliderTrack: '#E0E0E0',
  sliderThumb: '#333333',
};

// Dados fictícios para os placeholders da grid
const ASSET_PLACEHOLDERS = Array.from({ length: 8 }, (_, i) => i + 1);

const CreateWalletScreen = () => {
  const [profile, setProfile] = useState('Conservador');
  const [expectedReturn, setExpectedReturn] = useState(0.5);

  const handleGoBack = () => {
    console.log('Navegar para trás');
  };

  const handleCreateWallet = () => {
    console.log('Criar Carteira');
  };

  const handleRemoveAsset = (assetId: number) => {
    console.log('Remover ativo placeholder:', assetId);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">
        {/* 1. Cabeçalho */}
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <FeatherIcon name="arrow-left" size={28} color={COLORS.textDark} />
        </TouchableOpacity>

        {/* 2. Título (Baseado no wireframe) */}
        <Text style={styles.title}>Nome:</Text>

        {/* 3. Perfil Investidor (Picker Fictício) */}
        <Text style={styles.label}>Perfil Investidor</Text>
        <TouchableOpacity style={styles.pickerButton}>
          <Text style={styles.pickerButtonText}>{profile}</Text>
          <IonIcon
            name="swap-vertical"
            size={20}
            color={COLORS.placeholder}
          />
        </TouchableOpacity>

        {/* 4. Selecionar Ativos (Picker Fictício) */}
        <Text style={styles.label}>Selecione os ativos:</Text>
        <TouchableOpacity style={styles.pickerButton}>
          <Text style={[styles.pickerButtonText, styles.placeholderText]}>
            Selecione...
          </Text>
          <IonIcon
            name="swap-vertical"
            size={20}
            color={COLORS.placeholder}
          />
        </TouchableOpacity>

        {/* 5. Ativos Selecionados (Grid) */}
        <Text style={styles.label}>Ativos Selecionados:</Text>
        <View style={styles.gridContainer}>
          {ASSET_PLACEHOLDERS.map(id => (
            <View key={id} style={styles.assetBox}>
              <TouchableOpacity
                style={styles.removeAssetButton}
                onPress={() => handleRemoveAsset(id)}>
                <FeatherIcon
                  name="minus-circle"
                  size={20}
                  color={COLORS.placeholder}
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* 6. Slider de Retorno */}
        <Text style={styles.label}>Selecione o retorno diário esperado:</Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          step={0.01}
          value={expectedReturn}
          onValueChange={setExpectedReturn}
          minimumTrackTintColor={COLORS.sliderThumb}
          maximumTrackTintColor={COLORS.sliderTrack}
          thumbTintColor={COLORS.sliderThumb}
        />
        <Text style={styles.returnValueText}>
          {expectedReturn.toFixed(1)}
        </Text>

        {/* 7. Botão Criar Carteira */}
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateWallet}>
          <Text style={styles.createButtonText}>Criar Carteira</Text>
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
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  backButton: {
    padding: 5,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    color: COLORS.textDark,
    fontWeight: '500',
    marginBottom: 8,
    marginTop: 10,
  },
  pickerButton: {
    width: '100%',
    height: 50,
    borderColor: COLORS.inputBorder,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  pickerButtonText: {
    fontSize: 16,
    color: COLORS.textDark,
  },
  placeholderText: {
    color: COLORS.placeholder,
  },
  gridContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  assetBox: {
    width: '23%', // 100% / 4 colunas - (margem)
    aspectRatio: 1, // Faz o
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  removeAssetButton: {
    position: 'absolute',
    bottom: -8, // Posiciona no meio da borda inferior
    alignSelf: 'center',
    backgroundColor: COLORS.background, // Para cobrir a borda
    borderRadius: 10,
    padding: 0,
  },
  slider: {
    width: '100%',
    height: 40,
    marginTop: 10,
  },
  returnValueText: {
    textAlign: 'center',
    fontSize: 16,
    color: COLORS.textDark,
    fontWeight: '500',
    marginBottom: 30,
  },
  createButton: {
    width: '100%',
    backgroundColor: COLORS.success, // Nova cor
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default CreateWalletScreen;