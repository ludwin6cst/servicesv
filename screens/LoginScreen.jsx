import React, { useState } from 'react';
import {
    View,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Alert,
} from 'react-native';
import FormLogin from '../components/FormLogin';
import Header from '../components/Header';
import { Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableWithoutFeedback, Keyboard } from 'react-native';
import { buildApiUrl, API_CONFIG } from '../config/api';

export default function LoginScreen({ navigation }) {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        acceptTerms: false
    });
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    // Función para actualizar campos del formulario
    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Limpiar error del campo cuando el usuario empiece a escribir
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }));
        }
    };

    // Validaciones para login
    const validateForm = () => {
        const newErrors = {};

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email) {
            newErrors.email = 'El email es requerido';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'El email no es válido';
        }

        // Validar contraseña
        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        }

        // Validar términos
        if (!formData.acceptTerms) {
            newErrors.acceptTerms = 'Debes aceptar los términos y condiciones';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validateForm()) {
            Alert.alert('Error', 'Por favor corrige los errores en el formulario');
            return;
        }

        setIsLoading(true);

        try {
            // Aquí implementarías la lógica de login real
            const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.LOGIN), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    email: formData.email.toLowerCase().trim(),
                    password: formData.password
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Login exitoso - guardar token, navegar, etc.
                console.log('Datos del usuario logueado:', data.user);

                Alert.alert(
                    '¡Bienvenido!',
                    'Has iniciado sesión correctamente',
                    [{
                        text: 'OK',
                        onPress: () => navigation.navigate('OptionsScreens', {
                            // Pasar los datos del usuario a la siguiente pantalla
                            id: data.user._id || data.user.id,
                            name: data.user.name,
                            email: data.user.email,
                            phone: data.user.phone
                        })
                    }]
                );
            } else {
                // Manejar errores específicos del servidor
                if (response.status === 401) {
                    Alert.alert('Error', 'Email o contraseña incorrectos');
                } else {
                    Alert.alert('Error', data.message || 'Error al iniciar sesión');
                }
            }
        } catch (error) {
            console.error('Error de login:', error);
            Alert.alert(
                'Error de conexión',
                'No se pudo conectar con el servidor. Verifica tu conexión a internet.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        // Implementar lógica de Google Sign-In
        Alert.alert('Próximamente', 'Inicio de sesión con Google estará disponible pronto');
    };

    const handleForgotPassword = () => {
        // Navegar a pantalla de recuperación de contraseña
        navigation.navigate('ForgotPasswordScreen');
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Header onBackPress={() => navigation.goBack()} />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : null}
                keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContainer}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.innerContainer}>
                            <FormLogin
                                email={formData.email}
                                password={formData.password}
                                acceptTerms={formData.acceptTerms}

                                onChangeEmail={(value) => updateField('email', value)}
                                onChangePassword={(value) => updateField('password', value)}
                                onToggleTerms={() => updateField('acceptTerms', !formData.acceptTerms)}
                                onSubmit={handleLogin}
                                onGoogleLogin={handleGoogleLogin}
                                onForgotPassword={handleForgotPassword}
                                onNavigate={() => navigation.navigate('RegisterScreen')}

                                textoBoton={isLoading ? "INICIANDO SESIÓN..." : "INICIAR SESIÓN"}
                                textoAlternativo="¿No tienes una cuenta?"
                                textoAccion="Registrarse"
                                showOr={true}
                                showBtnGoogle={true}
                                showRecupPassword={true}
                                activeTab="login"

                                errors={errors}
                                isLoading={isLoading}

                                customContainerStyle={styles.formContainer}
                                customTextStyle={styles.footerText}
                            />
                        </View>
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );

}

const styles = StyleSheet.create({
    formContainer: {
        flex: 1,
        //backgroundColor: '#f5f5f5',
        paddingVertical: 20,
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingBottom: 60, // Aumentado para evitar el espacio blanco
    },

});