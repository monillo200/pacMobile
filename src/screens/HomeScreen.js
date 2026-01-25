import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, StyleSheet, Platform, Image } from 'react-native';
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
      desc: 'Visualizar o Cancelar mis Turnos pendientes.',
      screen: 'MisTurnos'
    },
    {
      title: 'Estudios',
      image: require('../../assets/images/MisEstudios1.png'),
      desc: 'Acceder a mis imágenes médicas.',
      screen: 'MisEstudios'
    },
  ];

  return (
    <SafeAreaView style={styles.mainContainer}>
      <LinearGradient colors={['#0047BB', '#001F52']} style={StyleSheet.absoluteFill} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.centerWrapper}>

          <View style={styles.grid}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.card}
                onPress={() => navigation.navigate(item.screen)}
              >
                <Image source={item.image} style={styles.cardIcon} resizeMode="contain" />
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
  mainContainer: { flex: 1, backgroundColor: '#0047BB' },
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
  cardIcon: { width: 80, height: 80, marginBottom: 10 },
  cardTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0047BB',
    marginTop: 5,
    fontFamily: 'Neometric-Bold'
  },
  cardDesc: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'Neometric-Regular'
  },
  footer: {
    backgroundColor: '#fff',
    padding: 15,
    paddingBottom: 30, // Increased padding for bottom overlap
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  footerText: {
    color: '#0047BB',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Neometric-Bold'
  }
});