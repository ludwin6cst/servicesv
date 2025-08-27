import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    Switch
} from 'react-native';
import Header from '../components/Header';

export default function ProviderWizardStep2({ navigation, route }) {
    const { userData, step1Data } = route.params;

    // Estados del formulario
    const [formData, setFormData] = useState({
        departments: [],
        municipalities: [],
        schedule: {
            monday: { available: true, start: '08:00', end: '18:00' },
            tuesday: { available: true, start: '08:00', end: '18:00' },
            wednesday: { available: true, start: '08:00', end: '18:00' },
            thursday: { available: true, start: '08:00', end: '18:00' },
            friday: { available: true, start: '08:00', end: '18:00' },
            saturday: { available: false, start: '08:00', end: '15:00' },
            sunday: { available: false, start: '08:00', end: '15:00' }
        }
    });

    const [errors, setErrors] = useState({});

    // Departamentos de El Salvador
    const departments = [
        'San Salvador',
        'La Libertad',
        'Santa Ana',
        'Sonsonate',
        'Ahuachapán',
        'San Miguel',
        'Usulután',
        'La Paz',
        'Chalatenango',
        'Cuscatlán',
        'Cabañas',
        'San Vicente',
        'La Unión',
        'Morazán'
    ];

    // Municipios principales por departamento (simplificado)
    const municipalitiesByDepartment = {
        'Ahuachapán': [
            'Ahuachapán',
            'Apaneca',
            'Atiquizaya',
            'Concepción de Ataco',
            'El Refugio',
            'Guaymango',
            'Jujutla',
            'San Francisco Menéndez',
            'San Lorenzo',
            'San Pedro Puxtla',
            'Tacuba',
            'Turín'
        ],
        'Santa Ana': [
            'Santa Ana',
            'Candelaria de la Frontera',
            'Chalchuapa',
            'Coatepeque',
            'El Congo',
            'El Porvenir',
            'Masahuat',
            'Metapán',
            'San Antonio Pajonal',
            'San Sebastián Salitrillo',
            'Santa Rosa Guachipilín',
            'Santiago de la Frontera',
            'Texistepeque'
        ],
        'Sonsonate': [
            'Sonsonate',
            'Acajutla',
            'Armenia',
            'Caluco',
            'Cuisnahuat',
            'Izalco',
            'Juayúa',
            'Nahuizalco',
            'Nahulingo',
            'Salcoatitán',
            'San Antonio del Monte',
            'San Julián',
            'Santa Catarina Masahuat',
            'Santa Isabel Ishuatán',
            'Santo Domingo de Guzmán'
        ],
        'Chalatenango': [
            'Chalatenango',
            'Agua Caliente',
            'Arcatao',
            'Azacualpa',
            'Citalá',
            'Comalapa',
            'Concepción Quezaltepeque',
            'Dulce Nombre de María',
            'El Carrizal',
            'El Paraíso',
            'La Laguna',
            'La Palma',
            'La Reina',
            'Las Vueltas',
            'Nueva Concepción',
            'Nueva Trinidad',
            'Nombre de Jesús',
            'Ojos de Agua',
            'Potonico',
            'San Antonio de la Cruz',
            'San Antonio Los Ranchos',
            'San Fernando',
            'San Francisco Lempa',
            'San Francisco Morazán',
            'San Ignacio',
            'San Isidro Labrador',
            'San José Cancasque',
            'San José Las Flores',
            'San Luis del Carmen',
            'San Miguel de Mercedes',
            'San Rafael',
            'Santa Rita',
            'Tejutla'
        ],
        'Cuscatlán': [
            'Cojutepeque',
            'Candelaria',
            'El Carmen',
            'El Rosario',
            'Monte San Juan',
            'Oratorio de Concepción',
            'San Bartolomé Perulapía',
            'San Cristóbal',
            'San José Guayabal',
            'San Pedro Perulapán',
            'San Rafael Cedros',
            'San Ramón',
            'Santa Cruz Analquito',
            'Santa Cruz Michapa',
            'Suchitoto',
            'Tenancingo'
        ],
        'La Libertad': [
            'Santa Tecla',
            'Antiguo Cuscatlán',
            'Chiltiupán',
            'Ciudad Arce',
            'Colón',
            'Comasagua',
            'Huizúcar',
            'Jayaque',
            'Jicalapa',
            'La Libertad',
            'Nuevo Cuscatlán',
            'Quezaltepeque',
            'Sacacoyo',
            'San Juan Opico',
            'San José Villanueva',
            'Tamanique',
            'Talnique',
            'Teotepeque',
            'Tepecoyo',
            'Zaragoza'
        ],
        'La Paz': [
            'Zacatecoluca',
            'Cuyultitán',
            'El Rosario',
            'Jerusalén',
            'Mercedes La Ceiba',
            'Olocuilta',
            'Paraíso de Osorio',
            'San Antonio Masahuat',
            'San Emigdio',
            'San Francisco Chinameca',
            'San Pedro Masahuat',
            'San Juan Nonualco',
            'San Juan Talpa',
            'San Juan Tepezontes',
            'San Luis La Herradura',
            'San Luis Talpa',
            'San Miguel Tepezontes',
            'San Pedro Nonualco',
            'Santa María Ostuma',
            'Santiago Nonualco',
            'Tapalhuaca'
        ],
        'La Unión': [
            'La Unión',
            'Anamorós',
            'Bolívar',
            'Concepción de Oriente',
            'Conchagua',
            'El Carmen',
            'El Sauce',
            'Intipucá',
            'Lislique',
            'Meanguera del Golfo',
            'Nueva Esparta',
            'Pasaquina',
            'Polorós',
            'San Alejo',
            'San José',
            'Santa Rosa de Lima',
            'Yayantique',
            'Yucuaiquín'
        ],
        'Morazán': [
            'San Francisco Gotera',
            'Arambala',
            'Cacaopera',
            'Chilanga',
            'Corinto',
            'Delicias de Concepción',
            'El Divisadero',
            'El Rosario',
            'Gualococti',
            'Guatajiagua',
            'Joateca',
            'Jocoaitique',
            'Jocoro',
            'Lolotiquillo',
            'Meanguera',
            'Osicala',
            'Perquín',
            'San Carlos',
            'San Fernando',
            'San Isidro',
            'San Simón',
            'Sensembra',
            'Sociedad',
            'Torola',
            'Yamabal',
            'Yoloaiquín'
        ],
        'San Miguel': [
            'San Miguel',
            'Carolina',
            'Chapeltique',
            'Chinameca',
            'Chirilagua',
            'Ciudad Barrios',
            'Comacarán',
            'El Tránsito',
            'Lolotique',
            'Moncagua',
            'Nueva Guadalupe',
            'Quelepa',
            'San Antonio',
            'San Gerardo',
            'San Jorge',
            'San Luis de la Reina',
            'San Rafael Oriente',
            'Sesori',
            'Uluazapa'
        ],
        'San Salvador': [
            'San Salvador',
            'Aguilares',
            'Apopa',
            'Ayutuxtepeque',
            'Cuscatancingo',
            'Delgado',
            'El Paisnal',
            'Guazapa',
            'Ilopango',
            'Mejicanos',
            'Nejapa',
            'Panchimalco',
            'Rosario de Mora',
            'San Marcos',
            'San Martín',
            'Santiago Texacuangos',
            'Santo Tomás',
            'Soyapango',
            'Tonacatepeque'
        ],
        'San Vicente': [
            'San Vicente',
            'Apastepeque',
            'Guadalupe',
            'San Cayetano Istepeque',
            'San Esteban Catarina',
            'San Ildefonso',
            'San Lorenzo',
            'San Sebastián',
            'Santa Clara',
            'Santo Domingo',
            'Tecoluca',
            'Tepetitán',
            'Verapaz'
        ],
        'Usulután': [
            'Usulután',
            'Alegría',
            'Berlín',
            'California',
            'Concepción Batres',
            'El Triunfo',
            'Ereguayquín',
            'Estanzuelas',
            'Jiquilisco',
            'Jucuapa',
            'Jucuarán',
            'Mercedes Umaña',
            'Nueva Granada',
            'Ozatlán',
            'Puerto El Triunfo',
            'San Agustín',
            'San Buenaventura',
            'San Dionisio',
            'San Francisco Javier',
            'Santa Elena',
            'Santa María',
            'Santiago de María',
            'Tecapán'
        ],
        'Cabañas': [
            'Sensuntepeque', 
            'Cinquera',
            'Dolores',
            'Guacotecti',
            'Ilobasco',
            'Jutiapa',
            'San Isidro',
            'Tejutepeque',
            'Victoria'
        ],
    };


    // Días de la semana en español
    const daysOfWeek = {
        monday: 'Lunes',
        tuesday: 'Martes',
        wednesday: 'Miércoles',
        thursday: 'Jueves',
        friday: 'Viernes',
        saturday: 'Sábado',
        sunday: 'Domingo'
    };

    // Horas disponibles
    const timeOptions = [
        '06:00', '07:00', '08:00', '09:00', '10:00', '11:00',
        '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
        '18:00', '19:00', '20:00', '21:00', '22:00'
    ];

    // Validar formulario
    const validateForm = () => {
        const newErrors = {};

        if (formData.departments.length === 0) {
            newErrors.departments = 'Debes seleccionar al menos un departamento';
        }

        if (formData.municipalities.length === 0) {
            newErrors.municipalities = 'Debes seleccionar al menos un municipio';
        }

        // Validar que al menos un día esté disponible
        const hasAvailableDay = Object.values(formData.schedule).some(day => day.available);
        if (!hasAvailableDay) {
            newErrors.schedule = 'Debes estar disponible al menos un día de la semana';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Manejar selección de departamentos
    const handleDepartmentToggle = (department) => {
        let updatedDepartments;
        if (formData.departments.includes(department)) {
            updatedDepartments = formData.departments.filter(d => d !== department);
            // También remover municipios de ese departamento
            const municipiesToRemove = municipalitiesByDepartment[department] || [];
            const updatedMunicipalities = formData.municipalities.filter(
                m => !municipiesToRemove.includes(m)
            );
            setFormData({
                ...formData,
                departments: updatedDepartments,
                municipalities: updatedMunicipalities
            });
        } else {
            updatedDepartments = [...formData.departments, department];
            setFormData({ ...formData, departments: updatedDepartments });
        }

        if (errors.departments) {
            setErrors(prev => ({ ...prev, departments: null }));
        }
    };

    // Manejar selección de municipios
    const handleMunicipalityToggle = (municipality) => {
        const updatedMunicipalities = formData.municipalities.includes(municipality)
            ? formData.municipalities.filter(m => m !== municipality)
            : [...formData.municipalities, municipality];

        setFormData({ ...formData, municipalities: updatedMunicipalities });
        if (errors.municipalities) {
            setErrors(prev => ({ ...prev, municipalities: null }));
        }
    };

    // Obtener municipios disponibles basado en departamentos seleccionados
    const getAvailableMunicipalities = () => {
        let municipalities = [];
        formData.departments.forEach(dept => {
            if (municipalitiesByDepartment[dept]) {
                municipalities = [...municipalities, ...municipalitiesByDepartment[dept]];
            }
        });
        return municipalities;
    };

    // Manejar cambios en el horario
    const handleScheduleChange = (day, field, value) => {
        setFormData({
            ...formData,
            schedule: {
                ...formData.schedule,
                [day]: {
                    ...formData.schedule[day],
                    [field]: value
                }
            }
        });

        if (errors.schedule) {
            setErrors(prev => ({ ...prev, schedule: null }));
        }
    };

    // Continuar al paso 3
    const handleContinue = () => {
        if (validateForm()) {
            navigation.navigate('ProviderWizardStep3', {
                userData,
                step1Data,
                step2Data: formData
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
                                <View style={[styles.progressStep, styles.completedStep]} />
                                <View style={[styles.progressStep, styles.activeStep]} />
                                <View style={styles.progressStep} />
                            </View>
                            <Text style={styles.progressText}>Paso 2 de 3</Text>
                        </View>

                        {/* Header */}
                        <View style={styles.headerContainer}>
                            <Text style={styles.title}>Cobertura y Horarios</Text>
                            <Text style={styles.subtitle}>
                                Define dónde trabajas y cuándo estás disponible
                            </Text>
                        </View>

                        {/* Department selection */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>¿En qué departamentos trabajas?</Text>
                            <Text style={styles.inputHelper}>Selecciona uno o más departamentos</Text>
                            <View style={styles.optionsContainer}>
                                {departments.map((department) => (
                                    <TouchableOpacity
                                        key={department}
                                        style={[
                                            styles.optionButton,
                                            formData.departments.includes(department) && styles.selectedOptionButton
                                        ]}
                                        onPress={() => handleDepartmentToggle(department)}
                                    >
                                        <Text style={[
                                            styles.optionButtonText,
                                            formData.departments.includes(department) && styles.selectedOptionButtonText
                                        ]}>
                                            {department}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                            {errors.departments && <Text style={styles.errorText}>{errors.departments}</Text>}
                        </View>

                        {/* Municipality selection */}
                        {formData.departments.length > 0 && (
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Municipios específicos</Text>
                                <Text style={styles.inputHelper}>
                                    Selecciona los municipios donde ofreces tus servicios
                                </Text>
                                <View style={styles.optionsContainer}>
                                    {getAvailableMunicipalities().map((municipality) => (
                                        <TouchableOpacity
                                            key={municipality}
                                            style={[
                                                styles.municipalityButton,
                                                formData.municipalities.includes(municipality) && styles.selectedMunicipalityButton
                                            ]}
                                            onPress={() => handleMunicipalityToggle(municipality)}
                                        >
                                            <Text style={[
                                                styles.municipalityButtonText,
                                                formData.municipalities.includes(municipality) && styles.selectedMunicipalityButtonText
                                            ]}>
                                                {municipality}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                                {errors.municipalities && <Text style={styles.errorText}>{errors.municipalities}</Text>}
                            </View>
                        )}

                        {/* Schedule */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Horarios de trabajo</Text>
                            <Text style={styles.inputHelper}>
                                Define tus horarios para cada día de la semana
                            </Text>

                            {Object.entries(daysOfWeek).map(([dayKey, dayName]) => (
                                <View key={dayKey} style={styles.scheduleRow}>
                                    <View style={styles.dayHeader}>
                                        <Text style={styles.dayName}>{dayName}</Text>
                                        <Switch
                                            value={formData.schedule[dayKey].available}
                                            onValueChange={(value) => handleScheduleChange(dayKey, 'available', value)}
                                            trackColor={{ false: '#e9ecef', true: '#3498db' }}
                                            thumbColor={formData.schedule[dayKey].available ? '#ffffff' : '#f4f3f4'}
                                        />
                                    </View>

                                    {formData.schedule[dayKey].available && (
                                        <View style={styles.timeContainer}>
                                            <View style={styles.timePickerContainer}>
                                                <Text style={styles.timeLabel}>Desde:</Text>
                                                <View style={styles.timePicker}>
                                                    {timeOptions.map((time) => (
                                                        <TouchableOpacity
                                                            key={`${dayKey}-start-${time}`}
                                                            style={[
                                                                styles.timeOption,
                                                                formData.schedule[dayKey].start === time && styles.selectedTimeOption
                                                            ]}
                                                            onPress={() => handleScheduleChange(dayKey, 'start', time)}
                                                        >
                                                            <Text style={[
                                                                styles.timeOptionText,
                                                                formData.schedule[dayKey].start === time && styles.selectedTimeOptionText
                                                            ]}>
                                                                {time}
                                                            </Text>
                                                        </TouchableOpacity>
                                                    ))}
                                                </View>
                                            </View>

                                            <View style={styles.timePickerContainer}>
                                                <Text style={styles.timeLabel}>Hasta:</Text>
                                                <View style={styles.timePicker}>
                                                    {timeOptions.map((time) => (
                                                        <TouchableOpacity
                                                            key={`${dayKey}-end-${time}`}
                                                            style={[
                                                                styles.timeOption,
                                                                formData.schedule[dayKey].end === time && styles.selectedTimeOption
                                                            ]}
                                                            onPress={() => handleScheduleChange(dayKey, 'end', time)}
                                                        >
                                                            <Text style={[
                                                                styles.timeOptionText,
                                                                formData.schedule[dayKey].end === time && styles.selectedTimeOptionText
                                                            ]}>
                                                                {time}
                                                            </Text>
                                                        </TouchableOpacity>
                                                    ))}
                                                </View>
                                            </View>
                                        </View>
                                    )}
                                </View>
                            ))}

                            {errors.schedule && <Text style={styles.errorText}>{errors.schedule}</Text>}
                        </View>

                        {/* Navigation buttons */}
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={styles.backButton}
                                onPress={() => navigation.goBack()}
                            >
                                <Text style={styles.backButtonText}>Anterior</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.continueButton}
                                onPress={handleContinue}
                            >
                                <Text style={styles.continueButtonText}>Continuar</Text>
                            </TouchableOpacity>
                        </View>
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
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 8,
    },
    inputHelper: {
        fontSize: 14,
        color: '#7f8c8d',
        marginBottom: 12,
    },
    optionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    optionButton: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    selectedOptionButton: {
        backgroundColor: '#3498db',
        borderColor: '#3498db',
    },
    optionButtonText: {
        fontSize: 14,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    selectedOptionButtonText: {
        color: '#ffffff',
    },
    municipalityButton: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 15,
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginBottom: 6,
    },
    selectedMunicipalityButton: {
        backgroundColor: '#e8f4f8',
        borderColor: '#3498db',
    },
    municipalityButtonText: {
        fontSize: 13,
        color: '#7f8c8d',
    },
    selectedMunicipalityButtonText: {
        color: '#2c3e50',
        fontWeight: '600',
    },
    scheduleRow: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    dayName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    timeContainer: {
        gap: 12,
    },
    timePickerContainer: {
        marginBottom: 8,
    },
    timeLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#7f8c8d',
        marginBottom: 8,
    },
    timePicker: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    timeOption: {
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
        minWidth: 50,
        alignItems: 'center',
    },
    selectedTimeOption: {
        backgroundColor: '#3498db',
        borderColor: '#3498db',
    },
    timeOptionText: {
        fontSize: 12,
        color: '#7f8c8d',
    },
    selectedTimeOptionText: {
        color: '#ffffff',
        fontWeight: '600',
    },
    errorText: {
        fontSize: 12,
        color: '#e74c3c',
        marginTop: 4,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 30,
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
    continueButton: {
        flex: 1,
        backgroundColor: '#3498db',
        borderRadius: 25,
        paddingVertical: 16,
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