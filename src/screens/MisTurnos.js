import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Modal,
  ScrollView
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import * as Print from 'expo-print';

export default function MisTurnos() {
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [turnos, setTurnos] = useState([]);

  // Estados para el Modal de Preparación
  const [modalVisible, setModalVisible] = useState(false);
  const [preparationContent, setPreparationContent] = useState({ titulo: '', instrucciones: '' });

  // URL DEFINITIVA PARA EL PORTAL ICRR
  const API_URL = 'https://pacientes.icrrportal.com.ar/api/apiTurnosToken.php';

  useEffect(() => {
    if (user?.idemp && token) {
      fetchTurnos();
    } else {
      setLoading(false);
      // Solo alertar si el componente está montado y no hay datos
      if (!user?.idemp) {
        Alert.alert("Sesión Incompleta", "No se pudo recuperar el ID del paciente. Por favor, reinicie la aplicación.");
      }
    }
  }, []);

  // --- ACCIÓN: BUSCAR ---
  const fetchTurnos = async () => {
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
        throw new Error(`Error de red: ${response.status}`);
      }

      const data = await response.json();
      // Validamos que el servidor devuelva un array para evitar errores en FlatList
      setTurnos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error en fetchTurnos:", error);
      Alert.alert("Error", "No se pudieron cargar los turnos en este momento.");
    } finally {
      setLoading(false);
    }
  };

  // --- ACCIÓN: IMPRIMIR (PREPARACIÓN) ---
  const handlePrintPreparation = async (preparacion_id) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ bandera: 'IMPRIMIR', btnId: preparacion_id })
      });

      if (!response.ok) throw new Error("Error al obtener preparación");

      const data = await response.json();

      if (data && data.length > 0) {
        setPreparationContent({
          titulo: data[0].titulo,
          instrucciones: data[0].instrucciones
        });
        setModalVisible(true);
      } else {
        Alert.alert("Aviso", "No hay instrucciones específicas para este estudio.");
      }
    } catch (error) {
      Alert.alert("Error", "No se pudo obtener la preparación.");
    }
  };

  const printHtml = async () => {
    const htmlContent = `
      <html>
        <body style="font-family: sans-serif; padding: 20px;">
          <h1 style="color: #0047BB;">${preparationContent.titulo}</h1>
          <p style="white-space: pre-wrap;">${preparationContent.instrucciones}</p>
        </body>
      </html>
    `;
    await Print.printAsync({ html: htmlContent });
  };

  // --- ACCIÓN: CANCELAR ---
  const handleCancelTurno = (item) => {
    Alert.alert(
      "Confirmar Cancelación",
      `¿Deseas cancelar el turno del ${item.fecha}?`,
      [
        { text: "No", style: "cancel" },
        {
          text: "Sí, cancelar",
          style: "destructive",
          onPress: async () => {
            try {
              const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                  'Authorization': `Bearer ${token}`,
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                  bandera: 'CANCELAR',
                  trjId: item.id,
                  trjNombre: `${user.nombre} ${user.apellido}`,
                  trjIdPac: user.idemp,
                  trjServicio: item.servicio,
                  trjFecha: item.fecha,
                  trjHora: item.hora,
                  trjEntidad: item.entidad
                })
              });

              if (!response.ok) throw new Error("Error al cancelar");

              const res = await response.json();
              if (res.status === 'success') {
                Alert.alert("Turno Cancelado", "El turno ha sido dado de baja correctamente.");
                setLoading(true);
                fetchTurnos();
              }
            } catch (error) {
              Alert.alert("Error", "No se pudo procesar la cancelación.");
            }
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={[styles.cardAccent, item.cancelado && { backgroundColor: '#ef4444' }]} />
      <View style={styles.cardContent}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{item.denominacion}</Text>
          <Text style={styles.date}>{item.fecha}</Text>
        </View>
        <Text style={styles.subtitle}>{item.hora} | {item.entidad}</Text>
        <Text style={styles.service}>{item.servicio}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, (item.preparacion_id && item.preparacion_id !== '0') ? styles.btnActive : styles.btnInactive]}
            onPress={() => handlePrintPreparation(item.preparacion_id)}
            disabled={!item.preparacion_id || item.preparacion_id === '0'}
          >
            <FontAwesome5 name="print" size={16} color={(item.preparacion_id && item.preparacion_id !== '0') ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnRed]}
            onPress={() => handleCancelTurno(item)}
            disabled={item.cancelado}
          >
            <FontAwesome5 name="times-circle" size={16} color={item.cancelado ? "#fca5a5" : "#ef4444"} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (loading) return <ActivityIndicator size="large" color="#0047BB" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={turnos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
        ListEmptyComponent={
          !loading && <Text style={styles.emptyText}>No tienes turnos pendientes.</Text>
        }
      />

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalCentered}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{preparationContent.titulo}</Text>
            <ScrollView style={{ maxHeight: 300 }}>
              <Text style={styles.instructionText}>{preparationContent.instrucciones}</Text>
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.btnCerrar} onPress={() => setModalVisible(false)}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontFamily: 'Neometric-Bold' }}>Cerrar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnImprimir} onPress={printHtml}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontFamily: 'Neometric-Bold' }}>Imprimir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  card: { backgroundColor: '#fff', borderRadius: 10, flexDirection: 'row', marginBottom: 12, elevation: 2 },
  cardAccent: { width: 5, backgroundColor: '#0047BB', borderTopLeftRadius: 10, borderBottomLeftRadius: 10 },
  cardContent: { flex: 1, padding: 12 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 13, fontWeight: 'bold', color: '#1e293b', flex: 1, fontFamily: 'Neometric-Bold' },
  date: { fontSize: 12, color: '#0047BB', fontWeight: 'bold', fontFamily: 'Neometric-Bold' },
  subtitle: { fontSize: 12, color: '#64748b', fontFamily: 'Neometric-Regular' },
  service: { fontSize: 11, color: '#94a3b8', marginTop: 4, fontFamily: 'Neometric-Regular' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 10, gap: 10 },
  btn: { width: 45, height: 38, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  btnActive: { backgroundColor: '#E6EFFD' },
  btnInactive: { backgroundColor: '#f1f5f9' },
  btnRed: { backgroundColor: '#fee2e2' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#94a3b8', fontSize: 14, fontFamily: 'Neometric-Regular' },
  modalCentered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalView: { width: '90%', backgroundColor: '#fff', borderRadius: 20, padding: 20 },
  modalTitle: { fontSize: 17, fontWeight: 'bold', marginBottom: 15, color: '#0047BB', textAlign: 'center', fontFamily: 'Neometric-Bold' },
  instructionText: { fontSize: 14, color: '#334155', lineHeight: 20, fontFamily: 'Neometric-Regular' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 },
  btnCerrar: { backgroundColor: '#64748b', padding: 12, borderRadius: 10, flex: 1, marginRight: 8, alignItems: 'center' },
  btnImprimir: { backgroundColor: '#0047BB', padding: 12, borderRadius: 10, flex: 1, marginLeft: 8, alignItems: 'center' }
});