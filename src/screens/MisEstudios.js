import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
  Image
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { StatusBar } from 'expo-status-bar';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function MisEstudios({ navigation }) { // Agregamos navigation prop
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [estudios, setEstudios] = useState([]);

  // URL DEFINITIVA PARA EL PORTAL ICRR
  const API_URL = 'https://pacientes.icrrportal.com.ar/api/apiEstudiosToken.php';

  useEffect(() => {
    if (user?.idemp && token) {
      fetchEstudios();
    } else {
      setLoading(false);
      if (!user?.idemp) {
        Alert.alert("Sesión Incompleta", "No se detectó el ID del paciente. Por favor, re-ingresa.");
      }
    }
  }, []);

  // --- LÓGICA DE CARGA ---
  const fetchEstudios = async () => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          bandera: 'BUSCAR',
          id_paciente: user.idemp
        })
      });

      if (!response.ok) {
        throw new Error(`Error servidor: ${response.status}`);
      }

      const data = await response.json();

      // Validamos que sea un array para la FlatList
      setEstudios(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Error estudios APK:", error);
      Alert.alert("Error", "No se pudieron cargar tus estudios en este momento.");
    } finally {
      setLoading(false);
    }
  };

  // --- LÓGICA DE ACCIONES (VISUALIZAR, INFORME, COMPARTIR) ---
  const handleAction = async (item, tipo) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          bandera: tipo,
          trjId: item.id
        })
      });

      if (!response.ok) throw new Error("Error en la solicitud");

      const res = await response.json();

      if (res.status === 'success' || res.url) {
        if (tipo === 'COMPARTIR') {
          const msg = `Hola! Te comparto las imágenes de mi estudio: ${res.url}`;
          Linking.openURL(`whatsapp://send?text=${encodeURIComponent(msg)}`);
        } else {
          // Abrir URL de informe o visualizador si existe (EXTERNO - NAVEGADOR)
          if (res.url) {
            Linking.openURL(res.url);
          } else {
            Alert.alert("No disponible", "La URL del documento no está lista.");
          }
        }
      } else {
        Alert.alert("No disponible", "El documento solicitado no se encuentra listo.");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo procesar la solicitud del documento.");
    }
  };

  // --- HELPERS ---
  const formatDate = (dateStr) => {
    // Espera formato "DD/MM/YYYY" de la API
    if (!dateStr || !dateStr.includes('/')) return dateStr;

    try {
      const [day, month, year] = dateStr.split('/');
      // Crear fecha (mes - 1 porque en JS es índice 0)
      const date = new Date(year, month - 1, day);

      const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

      const dayName = days[date.getDay()];
      const monthName = months[date.getMonth()];

      return `${dayName} ${day} de ${monthName} de ${year}`;
    } catch (e) {
      return dateStr; // Fallback si falla el parseo
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* HEADER con fondo sutil */}
      <View style={styles.cardHeader}>
        <Text style={styles.serviceTitle}>{item.descripcion || item.servicio}</Text>
      </View>

      <View style={styles.cardContent}>
        {/* 2. ESTUDIO */}
        <Text style={styles.studyName}>{item.estudio}</Text>

        {/* 3. FECHA (Formateada) */}
        <Text style={styles.dateText}>
          <FontAwesome5 name="calendar-alt" size={14} /> {formatDate(item.fecha)}
        </Text>

        {/* 4. MEDICO */}
        <Text style={styles.doctor}>
          <FontAwesome5 name="user-md" size={14} /> {item.medico}
        </Text>

        {/* BOTONERA (FontAwesome 5 Restaurado - Iconos Grandes) */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, item.hasImages ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'VISUALIZAR')}
            disabled={!item.hasImages}
          >
            <FontAwesome5 name="image" size={28} color={item.hasImages ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, item.hasReport ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'INFORME')}
            disabled={!item.hasReport}
          >
            <FontAwesome5 name="file-alt" size={28} color={item.hasReport ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, item.hasImages ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'COMPARTIR')}
            disabled={!item.hasImages}
          >
            <FontAwesome5 name="share-alt" size={28} color={item.hasImages ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (loading) return <ActivityIndicator size="large" color="#0047BB" style={{ flex: 1 }} />;

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <StatusBar style="light" />
      <FlatList
        data={estudios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>No se encontraron estudios registrados.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  card: {
    backgroundColor: '#fff',
    // Bordes Superiores Rectos, Inferiores Curvos
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,

    marginBottom: 20,
    elevation: 4,

    // Borde Azul Claro
    borderWidth: 1.5,
    borderColor: '#93C5FD', // Azul cielo más suave
    overflow: 'hidden', // Para que el header respete el border radius

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  // cardAccent removido

  cardHeader: {
    backgroundColor: '#E6EFFD', // Fondo azul muy suave
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  cardContent: {
    padding: 15
  },

  serviceTitle: {
    fontSize: 16, // Un poco más chico para que entre bien en el header
    fontWeight: 'bold',
    color: '#0047BB',
    fontFamily: 'Neometric-Bold',
    textTransform: 'uppercase'
  },
  studyName: {
    fontSize: 15,
    color: '#1e293b',
    fontWeight: '600',
    marginBottom: 8,
    fontFamily: 'Neometric-Bold'
  },
  dateText: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
    fontFamily: 'Neometric-Regular'
  },
  doctor: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 10,
    fontFamily: 'Neometric-Regular'
  },

  empty: { textAlign: 'center', marginTop: 50, color: '#94a3b8', fontSize: 14, fontFamily: 'Neometric-Regular' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5, gap: 15 }, // Más espacio entre botones
  btn: { width: 55, height: 48, borderRadius: 10, justifyContent: 'center', alignItems: 'center' }, // Botones ajustados
  btnActive: { backgroundColor: '#E6EFFD' },
  btnInactive: { backgroundColor: '#f1f5f9' }
});