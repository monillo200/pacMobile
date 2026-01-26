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
  ScrollView,
  Linking
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import * as Print from 'expo-print';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MisTurnos({ navigation }) {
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

  // --- HELPERS ---
  const formatDate = (dateStr) => {
    if (!dateStr || !dateStr.includes('/')) return dateStr;
    try {
      const [day, month, year] = dateStr.split('/');
      const date = new Date(year, month - 1, day);
      const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
      return `${days[date.getDay()]} ${day} de ${months[date.getMonth()]} de ${year}`;
    } catch (e) {
      return dateStr;
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* HEADER con fondo sutil */}
      <View style={styles.cardHeader}>
        <Text style={styles.serviceTitle}>{item.servicio || "Turno Médico"}</Text>
      </View>

      <View style={styles.cardContent}>
        {/* 2. ESTUDIO/DENOMINACION */}
        <Text style={styles.studyName}>{item.denominacion}</Text>

        {/* 3. FECHA Y HORA */}
        <Text style={styles.dateText}>
          <FontAwesome5 name="calendar-alt" size={14} /> {formatDate(item.fecha)}
        </Text>
        <Text style={styles.dateText}>
          <FontAwesome5 name="clock" size={14} /> {item.hora} hs
        </Text>

        {/* 4. ENTIDAD */}
        <Text style={styles.doctor}>
          <FontAwesome5 name="hospital" size={14} /> {item.entidad}
        </Text>

        {/* BOTONERA */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, (item.preparacion_id && item.preparacion_id !== '0') ? styles.btnActive : styles.btnInactive]}
            onPress={() => handlePrintPreparation(item.preparacion_id)}
            disabled={!item.preparacion_id || item.preparacion_id === '0'}
          >
            <FontAwesome5 name="file-medical-alt" size={28} color={(item.preparacion_id && item.preparacion_id !== '0') ? "#0047BB" : "#94a3b8"} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, styles.btnRed]}
            onPress={() => handleCancelTurno(item)}
            disabled={item.cancelado}
          >
            <FontAwesome5 name="times" size={28} color={item.cancelado ? "#fca5a5" : "#ef4444"} />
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
        data={turnos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
        ListEmptyComponent={
          !loading && <Text style={styles.empty}>No tienes turnos pendientes.</Text>
        }
      />

      <Modal visible={modalVisible} transparent={true} animationType="fade">
        <View style={styles.modalCentered}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>{preparationContent.titulo}</Text>
            <ScrollView style={{ maxHeight: 300 }}>
              <Text style={styles.instructionText}>{preparationContent.instrucciones}</Text>
            </ScrollView>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.btnCerrar} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnText}>Cerrar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnImprimir} onPress={printHtml}>
                <Text style={styles.btnText}>Imprimir / PDF</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  card: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    marginBottom: 20,
    elevation: 4,
    borderWidth: 1.5,
    borderColor: '#93C5FD',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  cardHeader: {
    backgroundColor: '#E6EFFD',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  cardContent: {
    padding: 15
  },
  serviceTitle: {
    fontSize: 16,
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
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5, gap: 15 },

  btn: { width: 55, height: 48, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  btnActive: { backgroundColor: '#E6EFFD' },
  btnInactive: { backgroundColor: '#f1f5f9' },
  btnRed: { backgroundColor: '#fee2e2' },

  // Estilos del Modal
  modalCentered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)' },
  modalView: { width: '85%', backgroundColor: '#fff', borderRadius: 20, padding: 25, elevation: 10 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#0047BB', textAlign: 'center', fontFamily: 'Neometric-Bold' },
  instructionText: { fontSize: 15, color: '#334155', lineHeight: 22, fontFamily: 'Neometric-Regular' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 25, gap: 10 },
  btnCerrar: { backgroundColor: '#64748b', padding: 14, borderRadius: 12, flex: 1, alignItems: 'center' },
  btnImprimir: { backgroundColor: '#0047BB', padding: 14, borderRadius: 12, flex: 1, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontFamily: 'Neometric-Bold', fontSize: 15 }
});