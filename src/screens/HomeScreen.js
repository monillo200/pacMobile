import React from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { StatusBar } from 'expo-status-bar';
import FooterInfo from '../components/FooterInfo';
import MenuCard from '../components/MenuCard';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  // Configuramos la barra superior con iconos modernos y limpios
  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: 'PAC - Portal',
      headerTitleAlign: 'left',
      headerStyle: {
        backgroundColor: '#fff',
      },
      headerTintColor: '#0047BB', // Pantone 2728C
      headerTitleStyle: { fontFamily: 'Neometric-Bold' },
      headerRight: () => (
        <View style={{ flexDirection: 'row', marginRight: 15, alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
            style={{ marginRight: 20, alignItems: 'center' }}
          >
            <FontAwesome5 name="user-circle" size={22} color="#0047BB" />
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
    {
      title: 'Turnos',
      image: require('../../assets/images/MisTurnos1.png'),
      desc: 'Ver o Cancelar mis Turnos.',
      screen: 'MisTurnos'
    },
    {
      title: 'Estudios',
      image: require('../../assets/images/MisEstudios1.png'),
      desc: 'Acceder a mis imágenes médicas.',
      screen: 'MisEstudios'
    },
    {
      title: 'Soporte Chat',
      image: require('../../assets/images/MisTurnos1.png'), // Reusamos imagen por ahora
      desc: 'Chatea con nuestro equipo.',
      screen: 'Chat'
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <StatusBar style="dark" />
      <LinearGradient colors={['#0047BB', '#001F52']} style={StyleSheet.absoluteFill} />

      {/* ScrollView para asegurar que se vea en pantallas chicas */}
      <ScrollView
        contentContainerStyle={[styles.contentContainer, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {menuItems.map((item, index) => (
          <MenuCard
            key={index}
            title={item.title}
            image={item.image}
            desc={item.desc}
            onPress={() => navigation.navigate(item.screen)}
          />
        ))}

        {/* Botón de Ayuda WhatsApp - Debajo de las Cards */}
        <TouchableOpacity
          style={styles.whatsappButton}
          onPress={() => Linking.openURL('https://api.whatsapp.com/send?phone=5493624880444')}
          activeOpacity={0.8}
        >
          <FontAwesome5 name="whatsapp" size={24} color="#FFF" style={{ marginRight: 10 }} />
          <Text style={styles.whatsappText}>¿Necesitas Ayuda?</Text>
        </TouchableOpacity>
      </ScrollView>

      <FooterInfo containerStyle={{ paddingBottom: insets.bottom + 10 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#0047BB' },
  contentContainer: {
    flexGrow: 1, // Permite scroll si falta espacio, o ocupa todo si sobra
    width: '100%',
    justifyContent: 'flex-start',
    gap: 30,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50, // Separación superior fija y generosa
    paddingBottom: 20
  },
  whatsappButton: {
    flexDirection: 'row',
    backgroundColor: '#25D366',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto', // EMPUJA AL FONDO, antes del footer
    marginBottom: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3
  },
  whatsappText: {
    color: '#fff',
    fontSize: 14, // Letra discreta
    fontWeight: 'bold',
    fontFamily: 'Neometric-Bold'
  }
});