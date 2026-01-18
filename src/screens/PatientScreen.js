import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
// import { useApi } from '../hooks/useApi';
// import { getPatientData } from '../api';

/**
 * Patient Screen
 * Displays patient information
 * TODO: Conectar con API PHP cuando tengas el endpoint
 */
export default function PatientScreen({ route }) {
  const { user } = useAuth();
  // const patientId = route?.params?.patientId || user?.id;
  
  // TODO: Descomentar cuando tengas el endpoint PHP
  // const { data: patientData, loading, error, refetch } = useApi(
  //   () => getPatientData(patientId),
  //   [patientId]
  // );

  // Simulación temporal
  const loading = false;
  const patientData = {
    id: 1,
    name: 'Paciente de Ejemplo',
    dni: '12345678',
    email: 'paciente@example.com',
    phone: '+54 11 1234-5678',
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Cargando datos...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>Nombre Completo</Text>
          <Text style={styles.value}>{patientData?.name || 'N/A'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>DNI</Text>
          <Text style={styles.value}>{patientData?.dni || 'N/A'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{patientData?.email || 'N/A'}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Teléfono</Text>
          <Text style={styles.value}>{patientData?.phone || 'N/A'}</Text>
        </View>

        {/* TODO: Agregar más campos según tu estructura de datos PHP */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});
