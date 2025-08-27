import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    ScrollView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Switch,
    Alert,
    RefreshControl,
    Image
} from 'react-native';
import Header from '../components/Header';

export default function ProviderDashboard({ navigation, route }) {
    const { userData, providerData: initialProviderData } = route.params;
    
    const [providerData, setProviderData] = useState(initialProviderData || null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

    // Cargar datos del proveedor si no los tenemos
    useEffect(() => {
        if (!providerData) {
            loadProviderData();
        }
    }, []);

    const loadProviderData = async () => {
        try {
            const response = await fetch(`http://192.168.1.192:5000/api/providers/profile/${userData.id}`);
            const data = await response.json();
            
            if (response.ok) {
                setProviderData(data.provider);
            } else {
                Alert.alert('Error', 'No se pudieron cargar los datos del proveedor');
            }
        } catch (error) {
            console.error('Error al cargar datos del proveedor:', error);
            Alert.alert('Error de conexión', 'No se pudo conectar con el servidor');
        }
    };

    // Actualizar estado de disponibilidad
    const toggleAvailability = async () => {
        if (!providerData) return;
        
        setIsUpdatingStatus(true);
        
        try {
            const newStatus = !providerData.isActive;
            
            const response = await fetch(`http://192.168.1.192:5000/api/providers/status/${userData.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ isActive: newStatus })
            });

            const data = await response.json();
            
            if (response.ok) {
                setProviderData(data.provider);
                Alert.alert(
                    'Estado actualizado',
                    `Ahora estás ${newStatus ? 'disponible' : 'no disponible'} para recibir solicitudes`
                );
            } else {
                Alert.alert('Error', data.message || 'Error al actualizar estado');
            }
        } catch (error) {
            console.error('Error al actualizar estado:', error);
            Alert.alert('Error de conexión', 'No se pudo actualizar el estado');
        } finally {
            setIsUpdatingStatus(false);
        }
    };

    // Refrescar datos
    const onRefresh = async () => {
        setIsRefreshing(true);
        await loadProviderData();
        setIsRefreshing(false);
    };

    // Obtener día actual
    const getCurrentDay = () => {
        const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const today = new Date().getDay();
        return days[today];
    };

    // Verificar si está disponible hoy
    const isAvailableToday = () => {
        if (!providerData) return false;
        const today = getCurrentDay();
        return providerData.schedule[today]?.available || false;
    };

    if (!providerData) {
        return (
            <SafeAreaView style={styles.container}>
                <Header showText={false} />
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Cargando perfil...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header 
                showText={false} 
                onBackPress={() => navigation.goBack()}
            />
            
            <ScrollView 
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
                }
            >
                {/* Header del proveedor */}
                <View style={styles.headerSection}>
                    <View style={styles.profileHeader}>
                        <View style={styles.profileImageContainer}>
                            {providerData.profileImage ? (
                                <Image source={{ uri: providerData.profileImage }} style={styles.profileImage} />
                            ) : (
                                <View style={styles.profileImagePlaceholder}>
                                    <Text style={styles.profileImagePlaceholderText}>
                                        {userData.name.charAt(0).toUpperCase()}
                                    </Text>
                                </View>
                            )}
                        </View>
                        
                        <View style={styles.profileInfo}>
                            <Text style={styles.providerName}>{userData.name}</Text>
                            <Text style={styles.providerCategory}>
                                {providerData.category.charAt(0).toUpperCase() + providerData.category.slice(1)}
                            </Text>
                            <Text style={styles.providerPhone}>{userData.phone}</Text>
                        </View>
                    </View>

                    {/* Estado de disponibilidad */}
                    <View style={styles.statusCard}>
                        <View style={styles.statusHeader}>
                            <Text style={styles.statusTitle}>Estado de disponibilidad</Text>
                            <Switch
                                value={providerData.isActive}
                                onValueChange={toggleAvailability}
                                disabled={isUpdatingStatus}
                                trackColor={{ false: '#e9ecef', true: '#27ae60' }}
                                thumbColor={providerData.isActive ? '#ffffff' : '#f4f3f4'}
                            />
                        </View>
                        
                        <View style={styles.statusInfo}>
                            <View style={[
                                styles.statusIndicator, 
                                { backgroundColor: providerData.isActive ? '#27ae60' : '#e74c3c' }
                            ]} />
                            <Text style={styles.statusText}>
                                {providerData.isActive ? 'Disponible para solicitudes' : 'No disponible'}
                            </Text>
                        </View>
                        
                        {providerData.isActive && (
                            <Text style={styles.todayStatus}>
                                Hoy {isAvailableToday() ? '✅ trabajas' : '❌ no trabajas'} según tu horario
                            </Text>
                        )}
                    </View>
                </View>

                {/* Estadísticas rápidas */}
                <View style={styles.statsSection}>
                    <Text style={styles.sectionTitle}>Resumen rápido</Text>
                    
                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <Text style={styles.statNumber}>{providerData.services.length + providerData.customServices.length}</Text>
                            <Text style={styles.statLabel}>Servicios</Text>
                        </View>
                        
                        <View style={styles.statCard}>
                            <Text style={styles.statNumber}>{providerData.coverage.departments.length}</Text>
                            <Text style={styles.statLabel}>Departamentos</Text>
                        </View>
                        
                        <View style={styles.statCard}>
                            <Text style={styles.statNumber}>${providerData.basePrice}</Text>
                            <Text style={styles.statLabel}>Precio base</Text>
                        </View>
                        
                        <View style={styles.statCard}>
                            <Text style={styles.statNumber}>0</Text>
                            <Text style={styles.statLabel}>Solicitudes</Text>
                        </View>
                    </View>
                </View>

                {/* Servicios ofrecidos */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Tus servicios</Text>
                    <View style={styles.servicesContainer}>
                        {providerData.services.map((service, index) => (
                            <View key={index} style={styles.serviceTag}>
                                <Text style={styles.serviceTagText}>{service}</Text>
                            </View>
                        ))}
                        {providerData.customServices.map((service, index) => (
                            <View key={`custom-${index}`} style={[styles.serviceTag, styles.customServiceTag]}>
                                <Text style={styles.serviceTagText}>{service}</Text>
                                <Text style={styles.customBadge}>Custom</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Cobertura */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Tu cobertura</Text>
                    <View style={styles.coverageCard}>
                        <Text style={styles.coverageLabel}>Departamentos:</Text>
                        <Text style={styles.coverageValue}>
                            {providerData.coverage.departments.join(', ')}
                        </Text>
                        
                        <Text style={styles.coverageLabel}>Municipios:</Text>
                        <Text style={styles.coverageValue}>
                            {providerData.coverage.municipalities.join(', ')}
                        </Text>
                    </View>
                </View>

                                        {/* Horarios de hoy */}
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Horario de hoy</Text>
                            <View style={[
                                styles.todayScheduleCard,
                                { borderLeftColor: isAvailableToday() ? '#27ae60' : '#e74c3c' }
                            ]}>
                                {isAvailableToday() ? (
                                    <>
                                        <Text style={styles.todayScheduleText}>
                                            ⏰ Trabajas de {providerData.schedule[getCurrentDay()].start} a {providerData.schedule[getCurrentDay()].end}
                                        </Text>
                                        <Text style={styles.todayScheduleSubtext}>
                                            Los clientes pueden contactarte en este horario
                                        </Text>
                                    </>
                                ) : (
                                    <>
                                        <Text style={styles.todayScheduleText}>
                                            🛌 Hoy no trabajas según tu horario
                                        </Text>
                                        <Text style={styles.todayScheduleSubtext}>
                                            Puedes cambiar tus horarios en configuración
                                        </Text>
                                    </>
                                )}
                            </View>
                        </View>

                {/* Acciones rápidas */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Acciones rápidas</Text>
                    
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonIcon}>✏️</Text>
                        <View style={styles.actionButtonContent}>
                            <Text style={styles.actionButtonTitle}>Editar perfil</Text>
                            <Text style={styles.actionButtonSubtitle}>Actualiza tu información y servicios</Text>
                        </View>
                        <Text style={styles.actionButtonArrow}>→</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonIcon}>📅</Text>
                        <View style={styles.actionButtonContent}>
                            <Text style={styles.actionButtonTitle}>Gestionar horarios</Text>
                            <Text style={styles.actionButtonSubtitle}>Modifica tu disponibilidad semanal</Text>
                        </View>
                        <Text style={styles.actionButtonArrow}>→</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={styles.actionButton}>
                        <Text style={styles.actionButtonIcon}>📊</Text>
                        <View style={styles.actionButtonContent}>
                            <Text style={styles.actionButtonTitle}>Ver estadísticas</Text>
                            <Text style={styles.actionButtonSubtitle}>Próximamente disponible</Text>
                        </View>
                        <Text style={styles.actionButtonArrow}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* Solicitudes pendientes (placeholder) */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Solicitudes pendientes</Text>
                    <View style={styles.emptyStateCard}>
                        <Text style={styles.emptyStateIcon}>📬</Text>
                        <Text style={styles.emptyStateTitle}>No tienes solicitudes pendientes</Text>
                        <Text style={styles.emptyStateText}>
                            Las nuevas solicitudes aparecerán aquí cuando los clientes te contacten
                        </Text>
                    </View>
                </View>
            </ScrollView>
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
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 16,
        color: '#7f8c8d',
    },
    headerSection: {
        marginTop: 20,
        marginBottom: 25,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    profileImageContainer: {
        marginRight: 16,
    },
    profileImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    profileImagePlaceholder: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileImagePlaceholderText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    profileInfo: {
        flex: 1,
    },
    providerName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 4,
    },
    providerCategory: {
        fontSize: 16,
        color: '#3498db',
        fontWeight: '600',
        marginBottom: 2,
    },
    providerPhone: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    statusCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    statusHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    statusTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    statusInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    statusIndicator: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 8,
    },
    statusText: {
        fontSize: 14,
        color: '#2c3e50',
        fontWeight: '500',
    },
    todayStatus: {
        fontSize: 12,
        color: '#7f8c8d',
        fontStyle: 'italic',
    },
    statsSection: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 12,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    statCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        flex: 1,
        minWidth: '45%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#3498db',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: '#7f8c8d',
        textAlign: 'center',
    },
    section: {
        marginBottom: 25,
    },
    servicesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    serviceTag: {
        backgroundColor: '#e8f4f8',
        borderRadius: 15,
        paddingVertical: 6,
        paddingHorizontal: 12,
        marginBottom: 8,
    },
    customServiceTag: {
        backgroundColor: '#fff3cd',
        borderColor: '#f39c12',
        borderWidth: 1,
    },
    serviceTagText: {
        fontSize: 14,
        color: '#2c3e50',
    },
    customBadge: {
        fontSize: 10,
        color: '#f39c12',
        fontWeight: 'bold',
        marginLeft: 4,
    },
    coverageCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    coverageLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#7f8c8d',
        marginTop: 8,
        marginBottom: 4,
    },
    coverageValue: {
        fontSize: 14,
        color: '#2c3e50',
        lineHeight: 20,
    },
    todayScheduleCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    todayScheduleText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 4,
    },
    todayScheduleSubtext: {
        fontSize: 12,
        color: '#7f8c8d',
    },
    actionButton: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    actionButtonIcon: {
        fontSize: 24,
        marginRight: 16,
    },
    actionButtonContent: {
        flex: 1,
    },
    actionButtonTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 2,
    },
    actionButtonSubtitle: {
        fontSize: 12,
        color: '#7f8c8d',
    },
    actionButtonArrow: {
        fontSize: 18,
        color: '#bdc3c7',
    },
    emptyStateCard: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    emptyStateIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    emptyStateTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptyStateText: {
        fontSize: 14,
        color: '#7f8c8d',
        textAlign: 'center',
        lineHeight: 20,
    },
});