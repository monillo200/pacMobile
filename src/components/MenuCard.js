import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';

export default function MenuCard({ title, image, desc, onPress, style }) {
    return (
        <TouchableOpacity
            style={[styles.card, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Image source={image} style={styles.cardIcon} resizeMode="contain" />
            <Text style={styles.cardTitle}>{title}</Text>
            <Text style={styles.cardDesc}>{desc}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        width: '100%',
        maxWidth: 400,
        height: 240, // Altura FIJA
        justifyContent: 'center'
    },
    cardIcon: {
        width: 130,
        height: 130,
        marginBottom: 5,
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#0047BB',
        marginTop: 5,
        fontFamily: 'Neometric-Bold'
    },
    cardDesc: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginTop: 5,
        fontFamily: 'Neometric-Regular'
    }
});
