// screens/RegisterScreen.jsx
import React, { useState } from 'react';
import {
    View,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet
} from 'react-native';
import FormLogin from '../components/FormLogin';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TouchableWithoutFeedback, Keyboard } from 'react-native';
import { buildApiUrl, API_CONFIG } from '../config/api';

export default function RegisterScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [activeTab, setActiveTab] = useState('register');

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            alert("Las contraseñas no coinciden");
            return;
        }
        if (!acceptTerms) {
            alert("Debes aceptar los términos y condiciones");
            return;
        }

        try {
            const response = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.REGISTER), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: username,
                    password,
                    email,
                    phone
                })
            });
            const data = await response.json();
            if (response.ok) {
                alert("¡Usuario registrado con éxito!");
                navigation.navigate('LoginScreen');
            } else {
                alert(data.message || "Error al registrar");
            }
        } catch (error) {
            alert("Error de conexión");
        }
    };

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Header onBackPress={() => navigation.navigate('LoginScreen')} />
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.registerContainer}>
                            <FormLogin
                                email={email}
                                password={password}
                                confirmPassword={confirmPassword}
                                username={username}
                                phone={phone}
                                acceptTerms={acceptTerms}
                                onChangeEmail={setEmail}
                                onChangePassword={setPassword}
                                onChangeConfirmPassword={setConfirmPassword}
                                onChangeUsername={setUsername}
                                onChangePhone={setPhone}
                                onToggleTerms={() => setAcceptTerms(!acceptTerms)}
                                onSubmit={handleRegister}
                                onGoogleLogin={() => console.log('Google Register')}
                                onForgotPassword={() => { }}
                                onNavigate={() => navigation.navigate('LoginScreen')}
                                textoBoton="REGISTRARSE"
                                textoAlternativo="¿Ya tienes una cuenta?"
                                textoAccion="Inicia sesión"
                                showUsername
                                showPhone
                                showConfirmPassword
                                activeTab={activeTab}
                                customContainerStyle={[styles.innerForm, styles.formRegister]}
                            />
                        </View>
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        paddingVertical: 20,
        paddingBottom: 20,
    },
    registerContainer: {
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    innerForm: {
        width: 350,
        backgroundColor: '#e0e0e0',
        borderRadius: 20,
        padding: 10,
    },
    formRegister: {
        flex: 1,
        backgroundColor: '#e0e0e0',
    }
});
