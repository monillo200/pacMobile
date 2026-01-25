import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export default function MisEstudios() {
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
          // Abrir URL de informe o visualizador si existe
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

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardAccent} />
      <View style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.estudio}</Text>
          <Text style={styles.date}>{item.fecha}</Text>
        </View>
        <Text style={styles.subtitle}>OPI: {item.id} | {item.servicio}</Text>
        <Text style={styles.doctor}>
          <FontAwesome5 name="user-md" size={10} /> {item.medico}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, item.hasImages ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'VISUALIZAR')}
            disabled={!item.hasImages}
          >
            <FontAwesome5 name="eye" size={16} color={item.hasImages ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, item.hasReport ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'INFORME')}
            disabled={!item.hasReport}
          >
            <FontAwesome5 name="file-pdf" size={16} color={item.hasReport ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, item.hasImages ? styles.btnActive : styles.btnInactive]}
            onPress={() => handleAction(item, 'COMPARTIR')}
            disabled={!item.hasImages}
          >
            <FontAwesome5 name="share-alt" size={16} color={item.hasImages ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (loading) return <ActivityIndicator size="large" color="#0047BB" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={estudios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>No se encontraron estudios registrados.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  card: { backgroundColor: '#fff', borderRadius: 10, flexDirection: 'row', marginBottom: 12, elevation: 2 },
  cardAccent: { width: 5, backgroundColor: '#0047BB', borderTopLeftRadius: 10, borderBottomLeftRadius: 10 },
  cardContent: { flex: 1, padding: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 13, fontWeight: 'bold', color: '#1e293b', flex: 1, marginRight: 5, fontFamily: 'Neometric-Bold' },
  date: { fontSize: 12, color: '#0047BB', fontWeight: 'bold', fontFamily: 'Neometric-Bold' },
  subtitle: { fontSize: 12, color: '#64748b', marginTop: 2, fontFamily: 'Neometric-Regular' },
  doctor: { fontSize: 11, color: '#64748b', marginTop: 4, fontStyle: 'italic', fontFamily: 'Neometric-Regular' },
  empty: { textAlign: 'center', marginTop: 50, color: '#94a3b8', fontSize: 14, fontFamily: 'Neometric-Regular' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10, gap: 10 },
  btn: { width: 45, height: 38, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnActive: { backgroundColor: '#E6EFFD' },
  btnInactive: { backgroundColor: '#f1f5f9' }
});