import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();

  // Configuramos la barra superior con iconos modernos y limpios
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'PAC - Portal',
      headerTitleAlign: 'left',
      headerStyle: {
        backgroundColor: '#fff',
      },
      headerTintColor: '#3b82f6', // Cambio a azul de la gama de la imagen
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 15, alignItems: 'center' }}>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Profile')} 
            style={{ marginRight: 20, alignItems: 'center' }}
          >
            <FontAwesome5 name="user-circle" size={22} color="#3b82f6" />
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={logout}
            style={{ alignItems: 'center' }}
          >
            <FontAwesome5 name="sign-out-alt" size={22} color="#d9534f" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, logout]);

  const menuItems = [
    { title: 'Turnos', icon: 'calendar-alt', desc: 'Visualizar o Cancelar mis Turnos pendientes.', screen: 'MisTurnos' },
    { title: 'Estudios', icon: 'file-medical-alt', desc: 'Acceder a mis imágenes médicas.', screen: 'MisEstudios' }, // <--- CORREGIDO: Debe coincidir con el nombre en AppNavigator
  ];

  return (
    <SafeAreaView style={styles.mainContainer}>
      {/* Gamma de azules actualizada según la imagen de referencia */}
      <LinearGradient colors={['#3b82f6', '#2563eb']} style={StyleSheet.absoluteFill} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.centerWrapper}>
          
          <View style={styles.grid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={styles.card}
                onPress={() => navigation.navigate(item.screen)}
              >
                <FontAwesome5 name={item.icon} size={50} color="#3b82f6" />
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText} numberOfLines={1}>
          PACIENTE: {user?.nombre} {user?.apellido} | DNI: {user?.dni} | ID: {user?.idemp || '---'}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#2563eb' },
  scrollContent: { flexGrow: 1, alignItems: 'center', paddingVertical: 20 },
  centerWrapper: { width: isWeb ? 500 : '100%', paddingHorizontal: 20 },
  grid: { gap: 20, marginTop: 10 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  cardTitle: { fontSize: 32, fontWeight: 'bold', color: '#1e40af', marginTop: 15 }, 
  cardDesc: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 10 },
  footer: {
    backgroundColor: '#fff',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  footerText: { color: '#1e40af', fontSize: 12, fontWeight: 'bold' } 
});