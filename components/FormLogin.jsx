import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native';

export default function FormLogin({
    email = '',
    password = '',
    confirmPassword = '',
    username = '',
    phone = '',
    acceptTerms = false,
    onChangeEmail = () => { },
    onChangePassword = () => { },
    onChangeConfirmPassword = () => { },
    onChangeUsername = () => { },
    onChangePhone = () => { },
    onToggleTerms = () => { },
    onSubmit = () => { },
    onGoogleLogin = () => { },
    onForgotPassword = () => { },
    onNavigate = () => { },
    textoBoton = 'INICIAR SESIÓN',
    textoAlternativo = '',
    textoAccion = '',
    showUsername = false,
    showPhone = false,
    showOr = false,
    showConfirmPassword = false,
    showRecupPassword = false,
    showBtnGoogle = false,
    customContainerStyle = {},
    customTextStyle = {},
    activeTab = "",
}) {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={[styles.containerGeneral, customContainerStyle]}>
                {/* Tabs */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'login' && styles.activeTab]}
                        onPress={() => navigation.navigate('LoginScreen')}
                    >
                        <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>
                            Login
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tab, activeTab === 'register' && styles.activeTab]}
                        onPress={() => navigation.navigate('RegisterScreen')}
                    >
                        <Text style={[styles.tabText, activeTab === 'register' && styles.activeTabText]}>
                            Registrarse
                        </Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.formContainer}>
                    <Text style={styles.inputLabel}>Correo electrónico</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.textInput}
                            placeholder="ejemplo@gmail.com"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={onChangeEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <Text style={styles.inputLabel}>Contraseña</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                        <TextInput
                            style={styles.textInput}
                            placeholder="••••••••"
                            placeholderTextColor="#999"
                            value={password}
                            onChangeText={onChangePassword}
                            secureTextEntry
                            autoCapitalize="none"
                        />
                    </View>

                    {showConfirmPassword && (
                        <>
                            <Text style={styles.inputLabel}>Confirmar contraseña</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Repite tu contraseña"
                                    placeholderTextColor="#999"
                                    value={confirmPassword}
                                    onChangeText={onChangeConfirmPassword}
                                    secureTextEntry
                                    autoCapitalize="none"
                                />
                            </View>
                        </>
                    )}

                    {showUsername && (
                        <>
                            <Text style={styles.inputLabel}>Nombre de usuario</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="person-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.textInput}
                                    placeholder="Ejemplo: Juan123"
                                    placeholderTextColor="#999"
                                    value={username}
                                    onChangeText={onChangeUsername}
                                    autoCapitalize="none"
                                />
                            </View>
                        </>
                    )}

                    {showPhone && (
                        <>
                            <Text style={styles.inputLabel}>Teléfono</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="phone-portrait-outline" size={20} color="#666" style={styles.inputIcon} />
                                <TextInput keyboardType="numeric"
                                    style={styles.textInput}
                                    placeholder="7777-7777"
                                    placeholderTextColor="#999"
                                    value={phone}
                                    onChangeText={onChangePhone}
                                    autoCapitalize="none"
                                />
                            </View>
                        </>
                    )}

                    {/* Checkbox */}
                    <TouchableOpacity
                        style={styles.checkboxContainer}
                        onPress={onToggleTerms}
                    >
                        <View style={[styles.checkbox, acceptTerms && styles.checkboxChecked]}>
                            {acceptTerms && <Ionicons name="checkmark" size={16} color="white" />}
                        </View>
                        <Text style={styles.checkboxText}>
                            Acepto todos los términos y condiciones
                        </Text>
                    </TouchableOpacity>

                    {/* Botón principal */}
                    <TouchableOpacity style={styles.loginButton} onPress={onSubmit}>
                        <Text style={styles.loginButtonText}>{textoBoton}</Text>
                    </TouchableOpacity>

                    {showOr && (
                        <>
                            <Text style={styles.orText}>--------------------- Or ---------------------</Text>
                        </>
                    )}

                    {/* Google Button */}
                    {showBtnGoogle && (
                        <TouchableOpacity style={styles.googleButton} onPress={onGoogleLogin}>
                            <Text style={styles.googleButtonText}>G</Text>
                            <Text style={styles.googleButtonTextMain}>Continuar con Google</Text>
                        </TouchableOpacity>
                    )}


                    {/* Footer Links */}
                    <View style={styles.footerLinks}>
                        {showRecupPassword && (
                            <TouchableOpacity onPress={onForgotPassword}>
                                <Text style={styles.linkText}>
                                    ¿Olvidaste tu contraseña? <Text style={styles.linkTextBlue}>Recuperar contraseña</Text>
                                </Text>
                            </TouchableOpacity>
                        )}

                        {textoAlternativo && textoAccion && (
                            <View style={customTextStyle}>
                                <TouchableOpacity onPress={onNavigate} style={styles.registerLink}>
                                    <Text style={styles.linkText}>
                                        {textoAlternativo} <Text style={styles.linkTextBlue}>{textoAccion}</Text>
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    containerGeneral: {
        backgroundColor: '#e0e0e0',
        padding: 10,
        borderRadius: 20,
        width: 370,         // Ancho fijo
        height: 610,        // Alto fijo
        alignSelf: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    backButton: {
        padding: 5,
    },
    profilePlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ddd',
    },
    logoSection: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    logoText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
        fontStyle: 'italic',
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 10,
        lineHeight: 22,
    },

    tabContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginBottom: 30,
        backgroundColor: '#e8e8e8',
        borderRadius: 25,
        padding: 4,
        marginTop: 10,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 20,
    },
    activeTab: {
        backgroundColor: '#2c3e50',
    },
    tabText: {
        fontSize: 16,
        color: '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: 'white',
    },
    formContainer: {
        paddingHorizontal: 20,
        flex: 1,
    },
    inputLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
        marginTop: 5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    inputIcon: {
        marginRight: 10,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#ddd',
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#2c3e50',
        borderColor: '#2c3e50',
    },
    checkboxText: {
        fontSize: 14,
        color: '#666',
        flex: 1,
    },
    loginButton: {
        backgroundColor: '#2c3e50',
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
        marginBottom: 15,
    },
    loginButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    orText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 15,
    },
    googleButton: {
        flexDirection: 'row',
        backgroundColor: '#2c3e50',
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    googleButtonText: {
        color: '#4285f4',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 10,
        backgroundColor: 'white',
        width: 24,
        height: 24,
        textAlign: 'center',
        borderRadius: 12,
        lineHeight: 24,
    },
    googleButtonTextMain: {
        color: 'white',
        fontSize: 16,
        fontWeight: '500',
    },
    footerLinks: {
        marginTop: 20,
        alignItems: 'center',
        gap: 20,  // si usas React Native >= 0.71, este es más limpio
      },
      
    registerLink: {
        marginTop: -15,
    },
    linkText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    linkTextBlue: {
        color: '#3498db',
        fontWeight: '500',
    },
})