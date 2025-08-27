import React, { useState } from 'react'
import { KeyboardAvoidingView, SafeAreaView, StyleSheet, Text, View, ScrollView, TouchableWithoutFeedback, Platform, Keyboard, Image, TouchableOpacity, Animated } from 'react-native'
import Header from '../components/Header'
import ProviderWizardStep1 from './ProviderWizardStep1'
import ProviderWizardStep2 from './ProviderWizardStep2'

export default function OptionsScreens({ navigation, route }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [animatedValue] = useState(new Animated.Value(1));
  

  // Obtener los datos del usuario pasados desde LoginScreen
  const userData = route.params?.userData || {};

  const handleOptionSelect = (option) => {
    setSelectedOption(option);

    // Animación suave al seleccionar
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleContinue = () => {
    if (selectedOption === 'provider') {
      // Navegar al wizard de registro de proveedor
      navigation.navigate('ProviderWizardStep1', {
        userData: {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          profileImage: userData.profileImage
        }
      });
    } else if (selectedOption === 'user') {
      // Navegar directamente al dashboard de cliente
      navigation.navigate('ClientDashboard', {
        userData: {
          id: userData.id,
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          profileImage: userData.profileImage
        }
      });
    }
  };

  const OptionCard = ({ type, title, description, icon, onPress, isSelected }) => (
    <Animated.View style={{ transform: [{ scale: animatedValue }] }}>
      <TouchableOpacity
        style={[
          styles.optionCard,
          isSelected && styles.selectedCard
        ]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.iconText}>{icon}</Text>
          <Text style={[styles.cardTitle, isSelected && styles.selectedText]}>
            {title}
          </Text>
        </View>

        <Text style={[styles.cardDescription, isSelected && styles.selectedDescription]}>
          {description}
        </Text>

        <View style={[styles.selectIndicator, isSelected && styles.selectedIndicator]}>
          <Text style={[styles.selectText, isSelected && styles.selectedSelectText]}>
            {isSelected ? '✓ Seleccionado' : 'Seleccionar'}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header showText={false} onBackPress={() => navigation.goBack()} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : null}
        keyboardVerticalOffset={Platform.OS === "ios" && Platform.OS === "android" ? 0 : 0}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Logo */}
            <Image source={require('../assets/images/logo.png')} style={styles.logo} />

            <Text style={styles.title}>
              Completa tu información para poder{'\n'}conectar con los usuarios de{'\n'}manera más efectiva!
            </Text>

            <Text style={styles.subtitle}>
              Selecciona el tipo de cuenta que mejor se adapte a ti:
            </Text>

            <View style={styles.optionsContainer}>
              <OptionCard 
                type="provider"
                title="Soy Proveedor"
                description="Ofrece tus servicios profesionales y conecta con clientes que necesitan tu experiencia. Crea tu perfil, muestra tu portafolio y gestiona tus servicios."
                icon="🏢"
                onPress={() => handleOptionSelect('provider')}
                isSelected={selectedOption === 'provider'}
              />

              <OptionCard
                type="user"
                title="Soy Usuario"
                description="Encuentra los mejores proveedores de servicios cerca de ti. Explora, compara, contacta y contrata profesionales de confianza para tus necesidades."
                icon="👤"
                onPress={() => handleOptionSelect('user')}
                isSelected={selectedOption === 'user'}
              />
            </View>

            {selectedOption && (
              <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                <Text style={styles.continueButtonText}>Continuar</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Los estilos permanecen igual que en tu código original
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 30,
    fontWeight: '500',
  },
  optionsContainer: {
    marginTop: 10,
  },
  optionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  selectedCard: {
    borderColor: '#3498db',
    backgroundColor: '#f8fbff',
    shadowColor: '#3498db',
    shadowOpacity: 0.2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconText: {
    fontSize: 24,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  selectedText: {
    color: '#3498db',
  },
  cardDescription: {
    fontSize: 15,
    color: '#7f8c8d',
    lineHeight: 22,
    marginBottom: 16,
  },
  selectedDescription: {
    color: '#5a6c7d',
  },
  selectIndicator: {
    backgroundColor: '#ecf0f1',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  selectedIndicator: {
    backgroundColor: '#3498db',
  },
  selectText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  selectedSelectText: {
    color: '#ffffff',
  },
  continueButton: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    alignSelf: 'center',
    marginTop: 20,
    minWidth: 160,
    shadowColor: '#3498db',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  continueButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
})