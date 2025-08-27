import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    Alert,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    ActivityIndicator
} from 'react-native';
import Header from '../components/Header';

export default function ProviderWizardStep3({ navigation, route }) {
    const { userData, step1Data, step2Data } = route.params;
    
    // Estados del formulario
    const [formData, setFormData] = useState({
        instagram: '',
        facebook: '',
        tiktok: '',
        whatsapp: userData.phone // Pre-llenar con el teléfono del registro
    });
    
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    // Validar URLs de redes sociales
    const validateSocialMedia = () => {
        const newErrors = {};
        
        // Validar Instagram (opcional)
        if (formData.instagram && !formData.instagram.match(/^@?[\w](?!.*?\.{2})[\w.]{1,28}[\w]$/)) {
            newErrors.instagram = 'Formato de Instagram inválido (ej: @usuario o usuario)';
        }
        
        // Validar Facebook (opcional)
        if (formData.facebook && formData.facebook.length > 0) {
            // Validación básica para Facebook (puede ser URL o nombre de página)
            if (formData.facebook.length < 3) {
                newErrors.facebook = 'El nombre de la página debe tener al menos 3 caracteres';
            }
        }
        
        // Validar TikTok (opcional)
        if (formData.tiktok && !formData.tiktok.match(/^@?[\w](?!.*?\.{2})[\w.]{1,28}[\w]$/)) {
            newErrors.tiktok = 'Formato de TikTok inválido (ej: @usuario o usuario)';
        }
        
        // Validar WhatsApp
        if (formData.whatsapp && !formData.whatsapp.match(/^\d{8}$/)) {
            newErrors.whatsapp = 'El número de WhatsApp debe tener 8 dígitos';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Formatear datos para enviar al servidor
    const prepareDataForServer = () => {
        return {
            // Datos del usuario (para actualizar role)
            userId: userData.id,
            
            // Datos del proveedor
            providerData: {
                // Paso 1
                category: step1Data.category,
                description: step1Data.description,
                services: step1Data.services,
                customServices: step1Data.customServices,
                basePrice: parseFloat(step1Data.basePrice),
                
                // Paso 2
                coverage: {
                    departments: step2Data.departments,
                    municipalities: step2Data.municipalities
                },
                schedule: step2Data.schedule,
                
                // Paso 3
                socialMedia: {
                    instagram: formData.instagram.startsWith('@') ? formData.instagram : `@${formData.instagram}`,
                    facebook: formData.facebook,
                    tiktok: formData.tiktok.startsWith('@') ? formData.tiktok : `@${formData.tiktok}`,
                    whatsapp: formData.whatsapp
                },
                
                // Estados iniciales
                isActive: true,
                profileImage: userData.profileImage || ''
            }
        };
    };

    // Enviar datos al servidor
    const handleCompleteRegistration = async () => {
        if (!validateSocialMedia()) {
            Alert.alert('Error', 'Por favor corrige los errores en el formulario');
            return;
        }

        setIsLoading(true);

        try {
            const dataToSend = prepareDataForServer();
            console.log('Enviando datos:', JSON.stringify(dataToSend, null, 2));
            
            const response = await fetch('http://192.168.1.192:5000/api/providers/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(dataToSend)
            });

            console.log('Response status:', response.status);
            console.log('Response headers:', response.headers);

            // Verificar si la respuesta es JSON
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const textResponse = await response.text();
                console.error('Respuesta no es JSON:', textResponse);
                throw new Error(`El servidor devolvió ${response.status}: ${textResponse.substring(0, 100)}...`);
            }

            const result = await response.json();
            console.log('Response data:', result);

            if (response.ok) {
                Alert.alert(
                    '¡Felicitaciones! 🎉',
                    'Tu perfil de proveedor ha sido creado exitosamente. Ya puedes empezar a recibir solicitudes de clientes.',
                    [{
                        text: 'Ir a mi Dashboard',
                        onPress: () => navigation.navigate('ProviderDashboard', {
                            userData: {
                                ...userData,
                                role: 'provider'
                            },
                            providerData: result.provider
                        })
                    }]
                );
            } else {
                Alert.alert('Error del servidor', result.message || 'Error al crear el perfil de proveedor');
            }
        } catch (error) {
            console.error('Error al registrar proveedor:', error);
            
            if (error.message.includes('JSON parse error') || error.message.includes('Unexpected character')) {
                Alert.alert(
                    'Error de servidor',
                    'El servidor no está respondiendo correctamente. Asegúrate de que el servidor backend esté ejecutándose en http://192.168.1.192:5000'
                );
            } else if (error.message.includes('Network request failed') || error.message.includes('fetch')) {
                Alert.alert(
                    'Error de conexión',
                    'No se pudo conectar con el servidor. Verifica:\n• Tu conexión a internet\n• Que el servidor esté ejecutándose\n• Que la IP sea correcta (192.168.1.192:5000)'
                );
            } else {
                Alert.alert(
                    'Error',
                    `Error inesperado: ${error.message}`
                );
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Omitir paso (redes sociales son opcionales)
    const handleSkip = () => {
        setFormData({
            instagram: '',
            facebook: '',
            tiktok: '',
            whatsapp: userData.phone
        });
        handleCompleteRegistration();
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header 
                showText={false} 
                onBackPress={() => navigation.goBack()} 
            />
            
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <ScrollView 
                        style={styles.scrollView}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        {/* Progress indicator */}
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBar}>
                                <View style={[styles.progressStep, styles.completedStep]} />
                                <View style={[styles.progressStep, styles.completedStep]} />
                                <View style={[styles.progressStep, styles.activeStep]} />
                            </View>
                            <Text style={styles.progressText}>Paso 3 de 3</Text>
                        </View>

                        {/* Header */}
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Redes Sociales</Text>
                            <Text style={styles.subtitle}>
                                Ayuda a los clientes a conocerte mejor conectando tus redes sociales
                            </Text>
                            <Text style={styles.optionalText}>
                                (Este paso es opcional, puedes omitirlo si lo deseas)
                            </Text>
                        </View>

                        {/* Resumen de información */}
                        <View style={styles.summaryCard}>
                            <Text style={styles.summaryTitle}>Resumen de tu perfil</Text>
                            
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Categoría:</Text>
                                <Text style={styles.summaryValue}>
                                    {step1Data.category.charAt(0).toUpperCase() + step1Data.category.slice(1)}
                                </Text>
                            </View>
                            
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Servicios:</Text>
                                <Text style={styles.summaryValue}>
                                    {[...step1Data.services, ...step1Data.customServices].length} servicios
                                </Text>
                            </View>
                            
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Precio desde:</Text>
                                <Text style={styles.summaryValue}>${step1Data.basePrice}</Text>
                            </View>
                            
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Cobertura:</Text>
                                <Text style={styles.summaryValue}>
                                    {step2Data.departments.length} departamento(s)
                                </Text>
                            </View>
                        </View>

                        {/* Social media inputs */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Conecta tus redes sociales</Text>
                            
                            {/* Instagram */}
                            <View style={styles.inputContainer}>
                                <View style={styles.inputHeader}>
                                    <Text style={styles.inputLabel}>📷 Instagram</Text>
                                    <Text style={styles.optionalLabel}>Opcional</Text>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.inputPrefix}>@</Text>
                                    <TextInput
                                        style={[styles.textInput, errors.instagram && styles.inputError]}
                                        placeholder="tu_usuario_instagram"
                                        value={formData.instagram.replace('@', '')}
                                        onChangeText={(text) => {
                                            setFormData({ ...formData, instagram: text });
                                            if (errors.instagram) {
                                                setErrors(prev => ({ ...prev, instagram: null }));
                                            }
                                        }}
                                        autoCapitalize="none"
                                    />
                                </View>
                                {errors.instagram && <Text style={styles.errorText}>{errors.instagram}</Text>}
                            </View>

                            {/* Facebook */}
                            <View style={styles.inputContainer}>
                                <View style={styles.inputHeader}>
                                    <Text style={styles.inputLabel}>📘 Facebook</Text>
                                    <Text style={styles.optionalLabel}>Opcional</Text>
                                </View>
                                <TextInput
                                    style={[styles.textInput, errors.facebook && styles.inputError]}
                                    placeholder="Nombre de tu página o perfil"
                                    value={formData.facebook}
                                    onChangeText={(text) => {
                                        setFormData({ ...formData, facebook: text });
                                        if (errors.facebook) {
                                            setErrors(prev => ({ ...prev, facebook: null }));
                                        }
                                    }}
                                />
                                {errors.facebook && <Text style={styles.errorText}>{errors.facebook}</Text>}
                            </View>

                            {/* TikTok */}
                            <View style={styles.inputContainer}>
                                <View style={styles.inputHeader}>
                                    <Text style={styles.inputLabel}>🎵 TikTok</Text>
                                    <Text style={styles.optionalLabel}>Opcional</Text>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.inputPrefix}>@</Text>
                                    <TextInput
                                        style={[styles.textInput, errors.tiktok && styles.inputError]}
                                        placeholder="tu_usuario_tiktok"
                                        value={formData.tiktok.replace('@', '')}
                                        onChangeText={(text) => {
                                            setFormData({ ...formData, tiktok: text });
                                            if (errors.tiktok) {
                                                setErrors(prev => ({ ...prev, tiktok: null }));
                                            }
                                        }}
                                        autoCapitalize="none"
                                    />
                                </View>
                                {errors.tiktok && <Text style={styles.errorText}>{errors.tiktok}</Text>}
                            </View>

                            {/* WhatsApp */}
                            <View style={styles.inputContainer}>
                                <View style={styles.inputHeader}>
                                    <Text style={styles.inputLabel}>📱 WhatsApp</Text>
                                    <Text style={styles.recommendedLabel}>Recomendado</Text>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.inputPrefix}>+503</Text>
                                    <TextInput
                                        style={[styles.textInput, errors.whatsapp && styles.inputError]}
                                        placeholder="12345678"
                                        value={formData.whatsapp}
                                        onChangeText={(text) => {
                                            setFormData({ ...formData, whatsapp: text });
                                            if (errors.whatsapp) {
                                                setErrors(prev => ({ ...prev, whatsapp: null }));
                                            }
                                        }}
                                        keyboardType="numeric"
                                        maxLength={8}
                                    />
                                </View>
                                {errors.whatsapp && <Text style={styles.errorText}>{errors.whatsapp}</Text>}
                                <Text style={styles.inputHelper}>
                                    Los clientes podrán contactarte directamente por WhatsApp
                                </Text>
                            </View>
                        </View>

                        {/* Benefits section */}
                        <View style={styles.benefitsSection}>
                            <Text style={styles.benefitsTitle}>¿Por qué agregar redes sociales?</Text>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>✨</Text>
                                <Text style={styles.benefitText}>Los clientes pueden ver tu trabajo anterior</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>🤝</Text>
                                <Text style={styles.benefitText}>Genera más confianza y credibilidad</Text>
                            </View>
                            <View style={styles.benefitItem}>
                                <Text style={styles.benefitIcon}>📈</Text>
                                <Text style={styles.benefitText}>Aumenta tus posibilidades de ser contratado</Text>
                            </View>
                        </View>

                        {/* Navigation buttons */}
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity 
                                style={styles.backButton} 
                                onPress={() => navigation.goBack()}
                                disabled={isLoading}
                            >
                                <Text style={styles.backButtonText}>Anterior</Text>
                            </TouchableOpacity>
                            
                            <TouchableOpacity 
                                style={styles.skipButton} 
                                onPress={handleSkip}
                                disabled={isLoading}
                            >
                                <Text style={styles.skipButtonText}>Omitir</Text>
                            </TouchableOpacity>
                        </View>

                        {/* Complete registration button */}
                        <TouchableOpacity 
                            style={[styles.completeButton, isLoading && styles.disabledButton]} 
                            onPress={handleCompleteRegistration}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#ffffff" size="small" />
                            ) : (
                                <Text style={styles.completeButtonText}>🎉 Completar Registro</Text>
                            )}
                        </TouchableOpacity>
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollView: {
        flex: 1,
        paddingHorizontal: 20,
    },
    progressContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    progressBar: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    progressStep: {
        width: 60,
        height: 4,
        backgroundColor: '#e9ecef',
        marginHorizontal: 2,
        borderRadius: 2,
    },
    activeStep: {
        backgroundColor: '#3498db',
    },
    completedStep: {
        backgroundColor: '#27ae60',
    },
    progressText: {
        fontSize: 14,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    headerContainer: {
        marginBottom: 25,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 8,
    },
    optionalText: {
        fontSize: 14,
        color: '#95a5a6',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    summaryCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        marginBottom: 6,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#7f8c8d',
        minWidth: 80,
        fontWeight: '600',
    },
    summaryValue: {
        fontSize: 14,
        color: '#2c3e50',
        flex: 1,
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 16,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
    },
    optionalLabel: {
        fontSize: 12,
        color: '#95a5a6',
        backgroundColor: '#ecf0f1',
        paddingVertical: 2,
        paddingHorizontal: 8,
        borderRadius: 10,
    },
    recommendedLabel: {
        fontSize: 12,
        color: '#27ae60',
        backgroundColor: '#d5f4e6',
        paddingVertical: 2,
        paddingHorizontal: 8,
        borderRadius: 10,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingHorizontal: 12,
    },
    inputPrefix: {
        fontSize: 16,
        color: '#7f8c8d',
        marginRight: 8,
        fontWeight: '600',
    },
    textInput: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    inputError: {
        borderColor: '#e74c3c',
    },
    inputHelper: {
        fontSize: 12,
        color: '#7f8c8d',
        marginTop: 4,
    },
    errorText: {
        fontSize: 12,
        color: '#e74c3c',
        marginTop: 4,
    },
    benefitsSection: {
        backgroundColor: '#f8fbff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 25,
        borderLeftWidth: 4,
        borderLeftColor: '#3498db',
    },
    benefitsTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 12,
    },
    benefitItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    benefitIcon: {
        fontSize: 16,
        marginRight: 12,
    },
    benefitText: {
        fontSize: 14,
        color: '#5a6c7d',
        flex: 1,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        gap: 15,
    },
    backButton: {
        flex: 1,
        backgroundColor: '#ecf0f1',
        borderRadius: 25,
        paddingVertical: 16,
    },
    backButtonText: {
        color: '#7f8c8d',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    skipButton: {
        flex: 1,
        backgroundColor: '#f39c12',
        borderRadius: 25,
        paddingVertical: 16,
    },
    skipButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    completeButton: {
        backgroundColor: '#27ae60',
        borderRadius: 25,
        paddingVertical: 16,
        marginBottom: 30,
        shadowColor: '#27ae60',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    disabledButton: {
        backgroundColor: '#bdc3c7',
    },
    completeButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});