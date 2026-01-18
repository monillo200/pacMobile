import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext'; 

export default function FooterInfo() {
  const { user } = useAuth(); 

  // Esto imprimirá en tu consola qué datos están llegando realmente
  console.log("DATOS EN FOOTER:", user);

  return (
    <View style={styles.userDataBar}>
      <Text style={styles.userText}>
        PACIENTE: {user?.nombre || '---'} {user?.apellido || '---'} | 
        DNI: {user?.dni || user?.doc || '---'} | 
        ID: {user?.idemp || user?.id || user?.uid || '---'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  userDataBar: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    elevation: 3,
  },
  userText: {
    color: '#0026e6', 
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    textTransform: 'uppercase'
  }
});