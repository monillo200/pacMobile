import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

// Componente Skeleton simple para carga premium
const SkeletonItem = ({ width, height, style }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.7, duration: 800, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.3, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, []);

  return (
    <Animated.View style={[{ opacity, backgroundColor: '#cbd5e1', borderRadius: 4, width, height }, style]} />
  );
};

export default function ProfileScreen() {
  const { user, token, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [conexiones, setConexiones] = useState([]);

  // Endpoint dedicado para perfil
  const API_URL = 'https://pacientes.icrrportal.com.ar/api/apiPerfilToken.php';

  useEffect(() => {
    if (user?.idemp && token) {
      fetchProfileData();
    }
  }, []);

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      // Usamos Promise.all: Datos + Auditoría + Delay mínimo de UX (1.5s) para ver la animación
      const [resDatos, resAudit] = await Promise.all([
        fetch(API_URL, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bandera: 'DATOS',
            id_paciente: user.idemp,
            doc_paciente: user.dni
          })
        }),
        fetch(API_URL, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bandera: 'AUDITORIA',
            id_paciente: user.idemp,
            doc_paciente: user.dni
          })
        }),
        new Promise(resolve => setTimeout(resolve, 1500)) // Delay UX
      ]);

      const dataDatos = await resDatos.json();
      const dataAudit = await resAudit.json();

      // 1. Procesar Datos Personales
      if (dataDatos.status === 'success' && dataDatos.data) {
        setProfileData(dataDatos.data);
      } else {
        // Fallback básico
        setProfileData({
          nombre_completo: user.nombre + ' ' + user.apellido,
          email: user.email,
          dni: user.dni || user.username
        });
      }

      // 2. Procesar Auditoría
      if (dataAudit.status === 'success' && Array.isArray(dataAudit.data)) {
        setConexiones(dataAudit.data);
      } else {
        setConexiones([]);
      }

    } catch (error) {
      console.error("Error fetching profile:", error);
      // Fallback en caso de error de red
      setProfileData({
        nombre_completo: user.nombre + ' ' + user.apellido,
        email: user.email,
        dni: user.dni || user.username
      });
    } finally {
      setLoading(false); // Simulamos un poco de delay visual suave
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Cerrar Sesión",
      "¿Estás seguro que quieres salir?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Salir", style: "destructive", onPress: logout }
      ]
    );
  };

  const getInitials = (name) => {
    if (!name) return "P";
    const parts = name.split(' ').filter(n => n.length > 2); // Filtrar preposiciones cortas
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase();
  };

  const InfoRow = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
      <View style={styles.infoIconContainer}>
        <FontAwesome5 name={icon} size={16} color="#0047BB" />
      </View>
      <View style={styles.infoTextContainer}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value || 'No especificado'}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <StatusBar style="light" />

      {/* HEADER DE PERFIL */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>
            {getInitials(profileData?.nombre_completo || user?.nombre)}
          </Text>
        </View>
        <Text style={styles.name}>
          {profileData?.nombre_completo || `${user?.nombre || ''} ${user?.apellido || ''}`}
        </Text>
        <Text style={styles.email}>{profileData?.email || user?.email}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* TARJETA DATOS PERSONALES */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Información Personal</Text>
          {loading ? (
            <View style={{ gap: 15 }}>
              {[1, 2, 3, 4, 5].map(i => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 15 }}>
                  <SkeletonItem width={30} height={30} style={{ borderRadius: 15 }} />
                  <View style={{ gap: 5 }}>
                    <SkeletonItem width={100} height={10} />
                    <SkeletonItem width={180} height={14} />
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <>
              <InfoRow icon="id-card" label="DNI / Documento" value={profileData?.dni || profileData?.nNroDocumento || user?.username} />
              <InfoRow icon="birthday-cake" label="Fecha de Nacimiento" value={profileData?.fec_nac} />
              <InfoRow icon="phone" label="Teléfono" value={profileData?.telefono || profileData?.sTelefono} />
              <InfoRow icon="map-marker-alt" label="Domicilio" value={profileData?.direccion || profileData?.sCalle} />
              <InfoRow icon="venus-mars" label="Sexo" value={profileData?.sexo} />
            </>
          )}
        </View>

        {/* ÚLTIMAS CONEXIONES */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Seguridad y Accesos</Text>
          <Text style={styles.helperText}>Últimas conexiones registradas a tu cuenta.</Text>

          {loading ? (
            <View style={{ gap: 15 }}>
              {[1, 2, 3].map(i => (
                <View key={i} style={{ flexDirection: 'row', gap: 15, paddingVertical: 5 }}>
                  <SkeletonItem width={30} height={30} style={{ borderRadius: 8 }} />
                  <View style={{ gap: 5 }}>
                    <SkeletonItem width={120} height={14} />
                    <SkeletonItem width={80} height={10} />
                  </View>
                </View>
              ))}
            </View>
          ) : (
            conexiones.length > 0 ? (
              conexiones.map((conn, index) => (
                <View key={index} style={styles.connRow}>
                  <View style={styles.connIconBox}>
                    <FontAwesome5 name="shield-alt" size={16} color="#10b981" />
                  </View>
                  <View style={styles.connDetails}>
                    <Text style={styles.connAction}>{conn.accion || 'Ingreso al Sistema'}</Text>
                    <Text style={styles.connDate}>{conn.fecha}</Text>
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <FontAwesome5 name="user-shield" size={24} color="#cbd5e1" />
                <Text style={styles.emptyText}>No hay historial reciente disponible.</Text>
              </View>
            )
          )}
        </View>

        {/* BOTÓN CERRAR SESIÓN */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <FontAwesome5 name="sign-out-alt" size={18} color="#ef4444" />
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  scrollContent: { padding: 20, paddingBottom: 40 },

  header: { alignItems: 'center', marginBottom: 25, marginTop: 10 },
  avatarContainer: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: '#0047BB',
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    shadowColor: '#0047BB', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5
  },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#fff', fontFamily: 'Neometric-Bold' },
  name: { fontSize: 22, fontWeight: 'bold', color: '#1e293b', textAlign: 'center', marginBottom: 5, fontFamily: 'Neometric-Bold' },
  email: { fontSize: 14, color: '#64748b', fontFamily: 'Neometric-Regular' },

  card: {
    backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#0f172a', marginBottom: 15, fontFamily: 'Neometric-Bold', borderBottomWidth: 1, borderBottomColor: '#f1f5f9', paddingBottom: 10 },

  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  infoIconContainer: { width: 35, alignItems: 'center' },
  infoTextContainer: { flex: 1 },
  infoLabel: { fontSize: 12, color: '#94a3b8', marginBottom: 2, fontFamily: 'Neometric-Regular' },
  infoValue: { fontSize: 15, color: '#334155', fontWeight: '500', fontFamily: 'Neometric-Regular' },

  helperText: { fontSize: 13, color: '#64748b', marginBottom: 15, fontFamily: 'Neometric-Regular' },

  // ESTILOS NUEVOS PARA AUDITORÍA VERTICAL
  connRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12, // Más espacio vertical
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  connIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ecfdf5', // Icono verde suave
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  connDetails: {
    flex: 1,
    justifyContent: 'center',
    gap: 2 // Pequeña separación vertical
  },
  connAction: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    fontFamily: 'Neometric-Bold'
  },
  connDate: {
    fontSize: 13,
    color: '#94a3b8',
    fontFamily: 'Neometric-Regular'
  },

  emptyState: { alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 13, color: '#94a3b8', marginTop: 8, fontFamily: 'Neometric-Regular' },

  logoutBtn: {
    flexDirection: 'row', backgroundColor: '#fee2e2', padding: 16, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', gap: 10
  },
  logoutText: { color: '#ef4444', fontWeight: 'bold', fontSize: 16, fontFamily: 'Neometric-Bold' }
});
