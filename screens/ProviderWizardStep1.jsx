import React, { useState, useEffect } from 'react';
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
import { getUserUrl } from '../config/api';


export default function ProviderWizardStep1({ navigation, route }) {
    const { userData } = route.params;

    // Estados del formulario
    const [formData, setFormData] = useState({
        category: '',
        description: '',
        services: [],
        customServices: [],
        basePrice: ''
    });

    const [customServiceText, setCustomServiceText] = useState('');
    const [errors, setErrors] = useState({});
    const [userInfo, setUserInfo] = useState(null);
    const [isLoadingUser, setIsLoadingUser] = useState(true);

    // Obtener datos del usuario desde la base de datos
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                // Si tenemos userData con ID, obtener datos actualizados desde la BD
                if (userData && userData.id) {
                    const response = await fetch(getUserUrl(userData.id), {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        console.log('Datos del usuario obtenidos desde BD:', data.user);
                        setUserInfo(data.user);
                    } else {
                        // Si falla la obtención desde BD, usar los datos pasados por parámetros
                        console.warn('No se pudieron obtener datos actualizados del usuario. Usando datos locales.');
                        setUserInfo(userData);
                    }
                } else {
                    // Si no hay ID, usar los datos pasados por parámetros
                    console.log('No hay ID de usuario, usando datos pasados por parámetros');
                    setUserInfo(userData);
                }
            } catch (error) {
                console.error('Error al obtener datos del usuario:', error);
                // En caso de error, usar los datos pasados por parámetros
                setUserInfo(userData);
            } finally {
                setIsLoadingUser(false);
            }
        };

        fetchUserData();
    }, [userData]);

    // Definir servicios por categoría
    const servicesByCategory = {
        barbero: [
            'Corte de cabello',
            'Afeitado',
            'Arreglo de barba',
            'Corte de cejas',
            'Tratamiento capilar'
        ],
        delivery: [
            'Entrega de comida',
            'Entrega de paquetes',
            'Entrega de medicinas',
            'Entrega de documentos',
            'Compras de supermercado'
        ],
        transporte: [
            'Viajes dentro de la ciudad',
            'Viajes al aeropuerto',
            'Viajes interdepartamentales',
            'Viajes a la playa',
            'Servicios de mudanza'
        ]
    };

    // Validar formulario
    const validateForm = () => {
        const newErrors = {};

        if (!formData.category) {
            newErrors.category = 'Debes seleccionar una categoría';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'La descripción es obligatoria';
        } else if (formData.description.length < 20) {
            newErrors.description = 'La descripción debe tener al menos 20 caracteres';
        } else if (formData.description.length > 500) {
            newErrors.description = 'La descripción no debe exceder 500 caracteres';
        }

        if (formData.services.length === 0 && formData.customServices.length === 0) {
            newErrors.services = 'Debes seleccionar al menos un servicio';
        }

        if (!formData.basePrice.trim()) {
            newErrors.basePrice = 'El precio base es obligatorio';
        } else if (isNaN(formData.basePrice) || parseFloat(formData.basePrice) <= 0) {
            newErrors.basePrice = 'El precio debe ser un número válido mayor a 0';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Manejar selección de categoría
    const handleCategorySelect = (category) => {
        setFormData({
            ...formData,
            category,
            services: [], // Limpiar servicios al cambiar categoría
            customServices: []
        });
        if (errors.category) {
            setErrors(prev => ({ ...prev, category: null }));
        }
    };

    // Manejar selección de servicios
    const handleServiceToggle = (service) => {
        const updatedServices = formData.services.includes(service)
            ? formData.services.filter(s => s !== service)
            : [...formData.services, service];

        setFormData({ ...formData, services: updatedServices });
        if (errors.services) {
            setErrors(prev => ({ ...prev, services: null }));
        }
    };

    // Agregar servicio personalizado
    const addCustomService = () => {
        if (customServiceText.trim() && !formData.customServices.includes(customServiceText.trim())) {
            setFormData({
                ...formData,
                customServices: [...formData.customServices, customServiceText.trim()]
            });
            setCustomServiceText('');
        }
    };

    // Remover servicio personalizado
    const removeCustomService = (service) => {
        setFormData({
            ...formData,
            customServices: formData.customServices.filter(s => s !== service)
        });
    };

    // Continuar al paso 2
    const handleContinue = () => {
        if (validateForm()) {
            navigation.navigate('ProviderWizardStep2', {
                userData: userInfo || userData, // Usar datos actualizados si están disponibles
                step1Data: formData
            });
        } else {
            Alert.alert('Error', 'Por favor corrige los errores en el formulario');
        }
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
                                <View style={[styles.progressStep, styles.activeStep]} />
                                <View style={styles.progressStep} />
                                <View style={styles.progressStep} />
                            </View>
                            <Text style={styles.progressText}>Paso 1 de 3</Text>
                        </View>

                        {/* Header */}
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Información Básica</Text>
                            <Text style={styles.subtitle}>
                                Cuéntanos sobre ti y los servicios que ofreces
                            </Text>
                        </View>

                        {/* User info display */}
                        <View style={styles.userInfoCard}>
                            <Text style={styles.sectionTitle}>Tu información</Text>
                            {isLoadingUser ? (
                                <View style={styles.loadingContainer}>
                                    <ActivityIndicator size="small" color="#3498db" />
                                    <Text style={styles.loadingText}>Cargando datos...</Text>
                                </View>
                            ) : userInfo ? (
                                <>
                                    <View style={styles.userInfoRow}>
                                        <Text style={styles.userInfoLabel}>Nombre:</Text>
                                        <Text style={styles.userInfoValue}>{userInfo.name}</Text>
                                    </View>
                                    <View style={styles.userInfoRow}>
                                        <Text style={styles.userInfoLabel}>Email:</Text>
                                        <Text style={styles.userInfoValue}>{userInfo.email}</Text>
                                    </View>
                                    <View style={styles.userInfoRow}>
                                        <Text style={styles.userInfoLabel}>Teléfono:</Text>
                                        <Text style={styles.userInfoValue}>{userInfo.phone}</Text>
                                    </View>
                                </>
                            ) : (
                                <Text style={styles.errorText}>No se pudieron cargar los datos del usuario</Text>
                            )}
                        </View>

                        {/* Category selection */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>¿Qué tipo de servicios ofreces?</Text>
                            <View style={styles.categoryContainer}>
                                {Object.keys(servicesByCategory).map((category) => (
                                    <TouchableOpacity
                                        key={category}
                                        style={[
                                            styles.categoryButton,
                                            formData.category === category && styles.selectedCategoryButton
                                        ]}
                                        onPress={() => handleCategorySelect(category)}
                                    >
                                        <Text style={[
                                            styles.categoryButtonText,
                                            formData.category === category && styles.selectedCategoryButtonText
                                        ]}>
                                            {category.charAt(0).toUpperCase() + category.slice(1)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                            {errors.category && <Text style={styles.errorText}>{errors.category}</Text>}
                        </View>

                        {/* Services selection */}
                        {formData.category && (
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Servicios específicos</Text>
                                <View style={styles.servicesContainer}>
                                    {servicesByCategory[formData.category].map((service) => (
                                        <TouchableOpacity
                                            key={service}
                                            style={[
                                                styles.serviceButton,
                                                formData.services.includes(service) && styles.selectedServiceButton
                                            ]}
                                            onPress={() => handleServiceToggle(service)}
                                        >
                                            <Text style={[
                                                styles.serviceButtonText,
                                                formData.services.includes(service) && styles.selectedServiceButtonText
                                            ]}>
                                                {service}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                {/* Custom services */}
                                <View style={styles.customServiceContainer}>
                                    <Text style={styles.customServiceLabel}>¿Ofreces otro servicio?</Text>
                                    <View style={styles.customServiceInputContainer}>
                                        <TextInput
                                            style={styles.customServiceInput}
                                            placeholder="Escribe el servicio..."
                                            value={customServiceText}
                                            onChangeText={setCustomServiceText}
                                            onSubmitEditing={addCustomService}
                                        />
                                        <TouchableOpacity
                                            style={styles.addButton}
                                            onPress={addCustomService}
                                        >
                                            <Text style={styles.addButtonText}>+</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {/* Display custom services */}
                                {formData.customServices.length > 0 && (
                                    <View style={styles.customServicesDisplay}>
                                        {formData.customServices.map((service, index) => (
                                            <View key={index} style={styles.customServiceTag}>
                                                <Text style={styles.customServiceTagText}>{service}</Text>
                                                <TouchableOpacity
                                                    onPress={() => removeCustomService(service)}
                                                    style={styles.removeButton}
                                                >
                                                    <Text style={styles.removeButtonText}>×</Text>
                                                </TouchableOpacity>
                                            </View>
                                        ))}
                                    </View>
                                )}

                                {errors.services && <Text style={styles.errorText}>{errors.services}</Text>}
                            </View>
                        )}

                        {/* Description */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Descripción profesional</Text>
                            <Text style={styles.inputHelper}>
                                Describe tu experiencia y lo que te hace especial (mínimo 20 caracteres)
                            </Text>
                            <TextInput
                                style={[styles.descriptionInput, errors.description && styles.inputError]}
                                placeholder="Ej: Barbero con 5 años de experiencia, especializado en cortes modernos y clásicos..."
                                value={formData.description}
                                onChangeText={(text) => {
                                    setFormData({ ...formData, description: text });
                                    if (errors.description) {
                                        setErrors(prev => ({ ...prev, description: null }));
                                    }
                                }}
                                multiline
                                numberOfLines={4}
                                maxLength={500}
                            />
                            <Text style={styles.characterCount}>
                                {formData.description.length}/500 caracteres
                            </Text>
                            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
                        </View>

                        {/* Base price */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Precio base aproximado</Text>
                            <Text style={styles.inputHelper}>
                                Precio desde el que ofreces tus servicios (en USD)
                            </Text>
                            <View style={styles.priceInputContainer}>
                                <Text style={styles.currencySymbol}>$</Text>
                                <TextInput
                                    style={[styles.priceInput, errors.basePrice && styles.inputError]}
                                    placeholder="0.00"
                                    value={formData.basePrice}
                                    onChangeText={(text) => {
                                        setFormData({ ...formData, basePrice: text });
                                        if (errors.basePrice) {
                                            setErrors(prev => ({ ...prev, basePrice: null }));
                                        }
                                    }}
                                    keyboardType="numeric"
                                />
                            </View>
                            {errors.basePrice && <Text style={styles.errorText}>{errors.basePrice}</Text>}
                        </View>

                        {/* Continue button */}
                        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
                            <Text style={styles.continueButtonText}>Continuar al Paso 2</Text>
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
    progressText: {
        fontSize: 14,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    headerContainer: {
        marginBottom: 25,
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
    },
    userInfoCard: {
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
    userInfoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    userInfoLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#7f8c8d',
        minWidth: 70,
    },
    userInfoValue: {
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
        marginBottom: 12,
    },
    categoryContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    categoryButton: {
        backgroundColor: '#ffffff',
        borderWidth: 2,
        borderColor: '#e9ecef',
        borderRadius: 25,
        paddingVertical: 12,
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    selectedCategoryButton: {
        borderColor: '#3498db',
        backgroundColor: '#f8fbff',
    },
    categoryButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#7f8c8d',
    },
    selectedCategoryButtonText: {
        color: '#3498db',
    },
    servicesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 15,
    },
    serviceButton: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 20,
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    selectedServiceButton: {
        backgroundColor: '#3498db',
        borderColor: '#3498db',
    },
    serviceButtonText: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    selectedServiceButtonText: {
        color: '#ffffff',
    },
    customServiceContainer: {
        marginTop: 15,
    },
    customServiceLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    customServiceInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    customServiceInput: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        marginRight: 10,
    },
    addButton: {
        backgroundColor: '#3498db',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    customServicesDisplay: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 10,
        gap: 8,
    },
    customServiceTag: {
        backgroundColor: '#e8f4f8',
        borderRadius: 15,
        paddingVertical: 6,
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
    },
    customServiceTagText: {
        fontSize: 14,
        color: '#2c3e50',
        marginRight: 8,
    },
    removeButton: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#e74c3c',
        justifyContent: 'center',
        alignItems: 'center',
    },
    removeButtonText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    inputHelper: {
        fontSize: 14,
        color: '#7f8c8d',
        marginBottom: 8,
    },
    descriptionInput: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    characterCount: {
        fontSize: 12,
        color: '#7f8c8d',
        textAlign: 'right',
        marginTop: 4,
    },
    priceInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingHorizontal: 16,
    },
    currencySymbol: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginRight: 8,
    },
    priceInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
        color: '#2c3e50',
    },
    inputError: {
        borderColor: '#e74c3c',
    },
    errorText: {
        fontSize: 12,
        color: '#e74c3c',
        marginTop: 4,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
    },
    loadingText: {
        fontSize: 14,
        color: '#7f8c8d',
        marginLeft: 10,
    },
    continueButton: {
        backgroundColor: '#3498db',
        borderRadius: 25,
        paddingVertical: 16,
        marginVertical: 30,
        shadowColor: '#3498db',
        shadowOffset: { width: 0, height: 4 },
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
});