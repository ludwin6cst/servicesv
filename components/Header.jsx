import React from 'react';
import { View, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Text } from 'react-native';
import { StyleSheet } from 'react-native';

export default function Header({ 
    onBackPress,
    showText = true,
    showLogo = true,
    showBackButton = true,
}) {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                {showBackButton && (
                    <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
                        <Ionicons name="chevron-back" size={24} color="#333" />
                    </TouchableOpacity>
                )}
                {showLogo && (
                    <Image source={require('../assets/images/logo.png')} style={styles.logo} />
                )}
            </View>

            {showText && (
                <View style={styles.logoSection}>
                    <Text style={styles.logoText}>ServiceSv</Text>
                    <Text style={styles.subtitle}>
                        Encuentra tus servicios con un{'\n'}toque.
                    </Text>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f8f9fa',
        paddingTop: 10,
        paddingBottom: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    backButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    logoSection: {
        alignItems: 'center',
        paddingVertical: 15,
    },
    logoText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        fontStyle: 'italic',
    },
    subtitle: {
        fontSize: 14,
        color: '#7f8c8d',
        textAlign: 'center',
        marginTop: 5,
        lineHeight: 20,
    },
});


