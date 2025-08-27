import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    Image,
    SafeAreaView,
    Modal,
    FlatList
} from 'react-native';
import Header from '../components/Header';
import * as ImagePicker from 'expo-image-picker';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


// Datos de departamentos y municipios de El Salvador
const DEPARTMENTS_DATA = {
    "Ahuachapán": ["Ahuachapán", "Apaneca", "Atiquizaya", "Concepción de Ataco", "El Refugio", "Guaymango", "Jujutla", "San Francisco Menéndez", "San Lorenzo", "San Pedro Puxtla", "Tacuba", "Turín"],
    "Santa Ana": ["Candelaria de la Frontera", "Chalchuapa", "Coatepeque", "El Congo", "El Porvenir", "Masahuat", "Metapán", "San Antonio Pajonal", "San Sebastián Salitrillo", "Santa Ana", "Santa Rosa Guachipilín", "Santiago de la Frontera", "Texistepeque"],
    "Sonsonate": ["Acajutla", "Armenia", "Caluco", "Cuisnahuat", "Izalco", "Juayúa", "Nahuizalco", "Nahulingo", "Salcoatitán", "San Antonio del Monte", "San Julián", "Santa Catarina Masahuat", "Santa Isabel Ishuatán", "Santo Domingo de Guzmán", "Sonsonate", "Sonzacate"],
    "Chalatenango": ["Agua Caliente", "Arcatao", "Azacualpa", "Citalá", "Comalapa", "Concepción Quezaltepeque", "Chalatenango", "Dulce Nombre de María", "El Carrizal", "El Paraíso", "La Laguna", "La Palma", "La Reina", "Las Vueltas", "Nombre de Jesús", "Nueva Concepción", "Nueva Trinidad", "Ojos de Agua", "Potonico", "San Antonio de la Cruz", "San Antonio Los Ranchos", "San Fernando", "San Francisco Lempa", "San Francisco Morazán", "San Ignacio", "San Isidro Labrador", "San José Cancasque", "San José Las Flores", "San Luis del Carmen", "San Miguel de Mercedes", "San Rafael", "Santa Rita", "Tejutla"],
    "La Libertad": ["Antiguo Cuscatlán", "Ciudad Arce", "Colón", "Comasagua", "Chiltiupán", "Huizúcar", "Jayaque", "Jicalapa", "La Libertad", "Nueva San Salvador", "Opico", "Quezaltepeque", "Sacacoyo", "San José Villanueva", "San Matías", "San Pablo Tacachico", "Tamanique", "Talnique", "Teotepeque", "Tepecoyo", "Zaragoza"],
    "San Salvador": ["Aguilares", "Apopa", "Ayutuxtepeque", "Cuscatancingo", "Ciudad Delgado", "El Paisnal", "Guazapa", "Ilopango", "Mejicanos", "Nejapa", "Panchimalco", "Rosario de Mora", "San Marcos", "San Martín", "San Salvador", "Santiago Texacuangos", "Santo Tomás", "Soyapango", "Tonacatepeque"],
    "Cuscatlán": ["Candelaria", "Cojutepeque", "El Carmen", "El Rosario", "Monte San Juan", "Oratorio de Concepción", "San Bartolomé Perulapía", "San Cristóbal", "San José Guayabal", "San Pedro Perulapán", "San Rafael Cedros", "San Ramón", "Santa Cruz Analquito", "Santa Cruz Michapa", "Suchitoto", "Tenancingo"],
    "La Paz": ["Cuyultitán", "El Rosario", "Jerusalén", "Mercedes La Ceiba", "Olocuilta", "Paraíso de Osorio", "San Antonio Masahuat", "San Emigdio", "San Francisco Chinameca", "San Juan Nonualco", "San Juan Talpa", "San Juan Tepezontes", "San Luis La Herradura", "San Luis Talpa", "San Miguel Tepezontes", "San Pedro Masahuat", "San Pedro Nonualco", "San Rafael Obrajuelo", "Santa María Ostuma", "Santiago Nonualco", "Tapalhuaca", "Zacatecoluca"],
    "Cabañas": ["Cinquera", "Dolores", "Guacotecti", "Ilobasco", "Jutiapa", "San Isidro", "Sensuntepeque", "Tejutepeque", "Victoria"],
    "San Vicente": ["Apastepeque", "Guadalupe", "San Cayetano Istepeque", "San Esteban Catarina", "San Ildefonso", "San Lorenzo", "San Sebastián", "San Vicente", "Santa Clara", "Santo Domingo", "Tecoluca", "Tepetitán", "Verapaz"],
    "Usulután": ["Alegría", "Berlín", "California", "Concepción Batres", "El Triunfo", "Ereguayquín", "Estanzuelas", "Jiquilisco", "Jucuapa", "Jucuarán", "Mercedes Umaña", "Nueva Granada", "Ozatlán", "Puerto El Triunfo", "San Agustín", "San Buenaventura", "San Dionisio", "San Francisco Javier", "Santa Elena", "Santa María", "Santiago de María", "Tecapán", "Usulután"],
    "San Miguel": ["Carolina", "Chapeltique", "Chinameca", "Chirilagua", "Ciudad Barrios", "Comacarán", "El Tránsito", "Lolotique", "Moncagua", "Nueva Guadalupe", "Nuevo Edén de San Juan", "Quelepa", "San Antonio del Mosco", "San Gerardo", "San Jorge", "San Luis de la Reina", "San Miguel", "San Rafael Oriente", "Sesori", "Uluazapa"],
    "Morazán": ["Arambala", "Cacaopera", "Chilanga", "Corinto", "Delicias de Concepción", "El Divisadero", "El Rosario", "Gualococti", "Guatajiagua", "Joateca", "Jocoaitique", "Jocoro", "Lolotiquillo", "Meanguera", "Osicala", "Perquín", "San Carlos", "San Fernando", "San Francisco Gotera", "San Isidro", "San Simón", "Sensembra", "Sociedad", "Torola", "Yamabal", "Yoloaiquín"],
    "La Unión": ["Anamorós", "Bolívar", "Concepción de Oriente", "Conchagua", "El Carmen", "El Sauce", "Intipucá", "La Unión", "Lilí", "Meanguera del Golfo", "Nueva Esparta", "Pasaquina", "Polorós", "San Alejo", "San José", "Santa Rosa de Lima", "Yayantique", "Yucuaiquín"]
};

const SERVICES_OPTIONS = [
    "Plomería", "Electricidad", "Carpintería", "Albañilería", "Pintura",
    "Jardinería", "Limpieza", "Reparación de electrodomésticos",
    "Instalación de aires acondicionados", "Soldadura", "Mecánica automotriz",
    "Reparación de techos", "Instalación de pisos", "Cerrajería",
    "Vidriería", "Fumigación", "Catering", "Fotografía", "Música", "Decoración"
];

const TIME_SLOTS = [
    "6:00 AM - 8:00 AM", "8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM",
    "12:00 PM - 2:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM",
    "6:00 PM - 8:00 PM", "8:00 PM - 10:00 PM"
];

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

export default function ProviderRegistrationScreen({ navigation, route }) {
    const [userData, setUserData] = useState({
        id: '',
        name: '',
        email: '',
        profileImage: null
    });

    const [providerData, setProviderData] = useState({
        services: [],
        department: '',
        municipalities: [],
        schedule: {},
        contacts: '',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState({});

    // Estados para modales
    const [showServiceModal, setShowServiceModal] = useState(false);
    const [showDepartmentModal, setShowDepartmentModal] = useState(false);
    const [showMunicipalityModal, setShowMunicipalityModal] = useState(false);
    const [showScheduleModal, setShowScheduleModal] = useState(false);

    useEffect(() => {
        setUserData({
            id: route.params?.id || '',
            name: route.params?.name || '',
            email: route.params?.email || '',
            profileImage: route.params?.profileImage || null
        });
    }, [route.params]);

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permisos necesarios', 'Se necesitan permisos para acceder a la galería');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        });

        if (!result.canceled) {
            setUserData(prev => ({ ...prev, profileImage: result.assets[0].uri }));
        }
    };

    const updateField = (field, value) => {
        setProviderData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: null }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (providerData.services.length === 0) {
            newErrors.services = 'Debe seleccionar al menos un servicio';
        }
        if (!providerData.department.trim()) {
            newErrors.department = 'El departamento es requerido';
        }
        if (providerData.municipalities.length === 0) {
            newErrors.municipalities = 'Debe seleccionar al menos un municipio';
        }
        if (Object.keys(providerData.schedule).length === 0) {
            newErrors.schedule = 'Debe seleccionar al menos un horario';
        }
        if (!providerData.contacts.trim()) {
            newErrors.contacts = 'Los contactos son requeridos';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegisterProvider = async () => {
        if (!validateForm()) {
            Alert.alert('Error', 'Por favor, complete todos los campos requeridos');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('http://192.168.1.192:5000/api/provider/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    userID: userData.id,
                    services: providerData.services,
                    department: providerData.department,
                    municipalities: providerData.municipalities,
                    schedule: providerData.schedule,
                    contacts: providerData.contacts,
                    profileImage: userData.profileImage
                })
            });

            const data = await response.json();

            if (response.ok) {
                Alert.alert(
                    '¡Registro exitoso!',
                    'Tu perfil de proveedor ha sido creado correctamente',
                    [{ text: 'OK', onPress: () => navigation.navigate('ProviderDashboard') }]
                );
            } else {
                Alert.alert('Error', data.message || 'Ocurrió un error al registrar el proveedor');
            }
        } catch (error) {
            console.error('Error al registrar el proveedor', error);
            Alert.alert(
                'Error de conexión',
                'No se pudo conectar al servidor. Por favor, verifica tu conexión a internet y vuelve a intentarlo.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    const renderUserInfo = () => (
        <View style={styles.userInfoContainer}>
            <TouchableOpacity style={styles.profileImageContainer} onPress={pickImage}>
                {userData.profileImage ? (
                    <Image source={{ uri: userData.profileImage }} style={styles.profileImage} />
                ) : (
                    <View style={styles.profileImagePlaceholder}>
                        <Text style={styles.profileImageText}>
                            {userData.name ? userData.name.charAt(0).toUpperCase() : '?'}
                        </Text>
                    </View>
                )}
                <View style={styles.editImageOverlay}>
                    <Text style={styles.editImageText}>✎</Text>
                </View>
            </TouchableOpacity>
            <View style={styles.userInfo}>
                <Text style={styles.userName}>{userData.name}</Text>
                <Text style={styles.userEmail}>{userData.email}</Text>
            </View>
        </View>
    );

    const ServiceModal = () => (
        <Modal visible={showServiceModal} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Seleccionar Servicios</Text>
                    <ScrollView style={styles.modalList}>
                        {SERVICES_OPTIONS.map((service, index) => {
                            const isSelected = providerData.services.includes(service);
                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.modalItem, isSelected && styles.selectedModalItem]}
                                    onPress={() => {
                                        if (isSelected) {
                                            updateField('services', providerData.services.filter(s => s !== service));
                                        } else {
                                            updateField('services', [...providerData.services, service]);
                                        }
                                    }}
                                >
                                    <Text style={[styles.modalItemText, isSelected && styles.selectedModalItemText]}>
                                        {service} {isSelected && '✓'}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                    <TouchableOpacity style={styles.modalCloseButton} onPress={() => setShowServiceModal(false)}>
                        <Text style={styles.modalCloseButtonText}>Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    const DepartmentModal = () => (
        <Modal visible={showDepartmentModal} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Seleccionar Departamento</Text>
                    <ScrollView style={styles.modalList}>
                        {Object.keys(DEPARTMENTS_DATA).map((dept, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.modalItem}
                                onPress={() => {
                                    updateField('department', dept);
                                    updateField('municipalities', []);
                                    setShowDepartmentModal(false);
                                }}
                            >
                                <Text style={styles.modalItemText}>{dept}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity style={styles.modalCloseButton} onPress={() => setShowDepartmentModal(false)}>
                        <Text style={styles.modalCloseButtonText}>Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    const MunicipalityModal = () => (
        <Modal visible={showMunicipalityModal} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Seleccionar Municipios</Text>
                    <ScrollView style={styles.modalList}>
                        {providerData.department && DEPARTMENTS_DATA[providerData.department]?.map((municipality, index) => {
                            const isSelected = providerData.municipalities.includes(municipality);
                            return (
                                <TouchableOpacity
                                    key={index}
                                    style={[styles.modalItem, isSelected && styles.selectedModalItem]}
                                    onPress={() => {
                                        if (isSelected) {
                                            updateField('municipalities', providerData.municipalities.filter(m => m !== municipality));
                                        } else {
                                            updateField('municipalities', [...providerData.municipalities, municipality]);
                                        }
                                    }}
                                >
                                    <Text style={[styles.modalItemText, isSelected && styles.selectedModalItemText]}>
                                        {municipality} {isSelected && '✓'}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>
                    <TouchableOpacity style={styles.modalCloseButton} onPress={() => setShowMunicipalityModal(false)}>
                        <Text style={styles.modalCloseButtonText}>Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    const ScheduleModal = () => (
        <Modal visible={showScheduleModal} transparent animationType="slide">
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Seleccionar Horarios</Text>
                    <ScrollView style={styles.modalList}>
                        {DAYS.map((day) => (
                            <View key={day} style={styles.daySection}>
                                <Text style={styles.dayTitle}>{day}</Text>
                                {TIME_SLOTS.map((timeSlot, index) => {
                                    const scheduleKey = `${day}-${timeSlot}`;
                                    const isSelected = providerData.schedule[scheduleKey];
                                    return (
                                        <TouchableOpacity
                                            key={index}
                                            style={[styles.timeSlotItem, isSelected && styles.selectedTimeSlot]}
                                            onPress={() => {
                                                const newSchedule = { ...providerData.schedule };
                                                if (isSelected) {
                                                    delete newSchedule[scheduleKey];
                                                } else {
                                                    newSchedule[scheduleKey] = true;
                                                }
                                                updateField('schedule', newSchedule);
                                            }}
                                        >
                                            <Text style={[styles.timeSlotText, isSelected && styles.selectedTimeSlotText]}>
                                                {timeSlot} {isSelected && '✓'}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        ))}
                    </ScrollView>
                    <TouchableOpacity style={styles.modalCloseButton} onPress={() => setShowScheduleModal(false)}>
                        <Text style={styles.modalCloseButtonText}>Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Header showText={false} onBackPress={() => navigation.goBack()} />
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
                        <View style={styles.content}>
                            {renderUserInfo()}

                            <View style={styles.formSection}>
                                {/* Servicios */}
                                <Text style={styles.sectionTitle}>Servicios que ofreces</Text>
                                <TouchableOpacity
                                    style={[styles.selectButton, errors.services && styles.inputError]}
                                    onPress={() => setShowServiceModal(true)}
                                >
                                    <View style={styles.selectButtonContent}>
                                        <AntDesign name="customerservice" size={24} color="black" />
                                        <Text style={styles.selectButtonText}>
                                            {providerData.services.length > 0
                                                ? `${providerData.services.length} servicio(s) seleccionado(s)`
                                                : "Seleccionar servicios"
                                            }
                                        </Text>
                                    </View>
                                    <Text style={styles.selectButtonArrow}>▼</Text>
                                </TouchableOpacity>
                                {errors.services && <Text style={styles.errorText}>{errors.services}</Text>}

                                {providerData.services.length > 0 && (
                                    <View style={styles.selectedItemsContainer}>
                                        {providerData.services.map((service, index) => (
                                            <View key={index} style={styles.selectedItem}>
                                                <Text style={styles.selectedItemText}>{service}</Text>
                                                <TouchableOpacity onPress={() => {
                                                    updateField('services', providerData.services.filter(s => s !== service));
                                                }}>
                                                    <Text style={styles.removeItemText}>×</Text>
                                                </TouchableOpacity>
                                            </View>
                                        ))}
                                    </View>
                                )}

                                {/* Departamento */}
                                <Text style={styles.sectionTitle}>Departamento</Text>
                                <TouchableOpacity
                                    style={[styles.selectButton, errors.department && styles.inputError]}
                                    onPress={() => setShowDepartmentModal(true)}
                                >
                                    <View style={styles.selectButtonContent}>
                                        <AntDesign name="earth" size={24} color="black" />
                                        <Text style={styles.selectButtonText}>
                                            {providerData.department ? providerData.department : "Seleccionar departamento"}
                                        </Text>
                                    </View>
                                    <Text style={styles.selectButtonArrow}>▼</Text>
                                </TouchableOpacity>
                                {errors.department && <Text style={styles.errorText}>{errors.department}</Text>}

                                {/* Municipios */}
                                <Text style={styles.sectionTitle}>Municipios</Text>
                                <TouchableOpacity
                                    style={[
                                        styles.selectButton,
                                        !providerData.department && styles.disabledButton,
                                        errors.municipalities && styles.inputError
                                    ]}
                                    onPress={() => providerData.department && setShowMunicipalityModal(true)}
                                    disabled={!providerData.department}
                                >
                                    <View style={styles.selectButtonContent}>
                                        <AntDesign name="enviromento" size={24} color="black" />
                                        <Text style={[styles.selectButtonText, !providerData.department && styles.disabledText]}>
                                            {providerData.municipalities.length > 0
                                                ? `${providerData.municipalities.length} municipio(s) seleccionado(s)`
                                                : "Seleccionar municipios"
                                            }
                                        </Text>
                                    </View>
                                    <Text style={styles.selectButtonArrow}>▼</Text>
                                </TouchableOpacity>
                                {errors.municipalities && <Text style={styles.errorText}>{errors.municipalities}</Text>}

                                {providerData.municipalities.length > 0 && (
                                    <View style={styles.selectedItemsContainer}>
                                        {providerData.municipalities.map((municipality, index) => (
                                            <View key={index} style={styles.selectedItem}>
                                                <Text style={styles.selectedItemText}>{municipality}</Text>
                                                <TouchableOpacity onPress={() => {
                                                    updateField('municipalities', providerData.municipalities.filter(m => m !== municipality));
                                                }}>
                                                    <Text style={styles.removeItemText}>×</Text>
                                                </TouchableOpacity>
                                            </View>
                                        ))}
                                    </View>
                                )}

                                {/* Horarios */}
                                <Text style={styles.sectionTitle}>Horarios de disponibilidad</Text>
                                <TouchableOpacity
                                    style={[styles.selectButton, errors.schedule && styles.inputError]}
                                    onPress={() => setShowScheduleModal(true)}
                                >
                                    <View style={styles.selectButtonContent}>
                                        <MaterialIcons name="schedule" size={24} color="black" />
                                        <Text style={styles.selectButtonText}>
                                            {Object.keys(providerData.schedule).length > 0
                                                ? `${Object.keys(providerData.schedule).length} horario(s) seleccionado(s)`
                                                : "Seleccionar horarios"
                                            }
                                        </Text>
                                    </View>
                                    <Text style={styles.selectButtonArrow}>▼</Text>
                                </TouchableOpacity>
                                {errors.schedule && <Text style={styles.errorText}>{errors.schedule}</Text>}

                                {/* Contactos */}
                                <Text style={styles.sectionTitle}>Contactos adicionales</Text>
                                <TextInput
                                    style={[styles.input, styles.multilineInput, errors.contacts && styles.inputError]}
                                    placeholder="WhatsApp, teléfono, redes sociales, etc."
                                    value={providerData.contacts}
                                    onChangeText={(value) => updateField('contacts', value)}
                                    placeholderTextColor="#999"
                                    multiline
                                    numberOfLines={3}
                                />
                                {errors.contacts && <Text style={styles.errorText}>{errors.contacts}</Text>}

                                <TouchableOpacity
                                    style={[styles.registerButton, isLoading && styles.disabledButton]}
                                    onPress={handleRegisterProvider}
                                    disabled={isLoading}
                                >
                                    <Text style={styles.registerButtonText}>
                                        {isLoading ? "REGISTRANDO..." : "REGISTRAR PROVEEDOR"}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>

            <ServiceModal />
            <DepartmentModal />
            <MunicipalityModal />
            <ScheduleModal />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    content: {
        flex: 1,
        paddingTop: 20,
    },
    logo: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#2c3e50',
        marginTop: 20,
        marginBottom: 10,
    },
    title: {
        fontSize: 16,
        color: '#7f8c8d',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 30,
    },
    userInfoContainer: {
        backgroundColor: '#e9ecef',
        borderRadius: 16,
        padding: 20,
        marginBottom: 30,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    profileImageContainer: {
        marginRight: 15,
        position: 'relative',
    },
    profileImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 3,
        borderColor: '#3498db',
    },
    profileImagePlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#2980b9',
    },
    profileImageText: {
        color: '#ffffff',
        fontSize: 32,
        fontWeight: 'bold',
    },
    editImageOverlay: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#34495e',
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    editImageText: {
        color: '#ffffff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    formSection: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
        marginTop: 20,
    },
    selectButton: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        borderWidth: 2,
        borderColor: '#e9ecef',
        color: '#2c3e50',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    selectButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    selectButtonText: {
        fontSize: 16,
        color: '#2c3e50',
        marginLeft: 12,
    },
    selectButtonArrow: {
        fontSize: 12,
        color: '#7f8c8d',
        marginLeft: 8,
    },
    disabledButton: {
        backgroundColor: '#f8f9fa',
        borderColor: '#dee2e6',
    },
    disabledText: {
        color: '#adb5bd',
    },
    inputError: {
        borderColor: '#e74c3c',
        borderWidth: 2,
    },
    errorText: {
        color: '#e74c3c',
        fontSize: 12,
        marginTop: 4,
        marginLeft: 4,
    },
    selectedItemsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 8,
        gap: 8,
    },
    selectedItem: {
        backgroundColor: '#3498db',
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
    },
    selectedItemText: {
        color: '#ffffff',
        fontSize: 14,
        marginRight: 6,
    },
    removeItemText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    input: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        borderWidth: 2,
        borderColor: '#e9ecef',
        color: '#2c3e50',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    multilineInput: {
        height: 100,
        textAlignVertical: 'top',
        paddingTop: 16,
    },
    registerButton: {
        backgroundColor: '#2c3e50',
        borderRadius: 25,
        paddingVertical: 18,
        marginTop: 30,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    registerButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    // Estilos para modales
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    modalContent: {
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 20,
        width: '100%',
        maxHeight: '80%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        textAlign: 'center',
        marginBottom: 20,
    },
    modalList: {
        maxHeight: 400,
    },
    modalItem: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    selectedModalItem: {
        backgroundColor: '#e3f2fd',
        borderBottomColor: '#bbdefb',
    },
    modalItemText: {
        fontSize: 16,
        color: '#2c3e50',
    },
    selectedModalItemText: {
        color: '#1976d2',
        fontWeight: '600',
    },
    modalCloseButton: {
        backgroundColor: '#2c3e50',
        borderRadius: 12,
        paddingVertical: 12,
        marginTop: 20,
        alignItems: 'center',
    },
    modalCloseButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    // Estilos para horarios
    daySection: {
        marginBottom: 16,
    },
    dayTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#f8f9fa',
        borderRadius: 8,
    },
    timeSlotItem: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        marginHorizontal: 16,
        marginVertical: 2,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    selectedTimeSlot: {
        backgroundColor: '#e3f2fd',
        borderColor: '#bbdefb',
    },
    timeSlotText: {
        fontSize: 14,
        color: '#2c3e50',
    },
    selectedTimeSlotText: {
        color: '#1976d2',
        fontWeight: '600',
    },
});