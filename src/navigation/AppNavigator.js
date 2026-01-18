import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { View, Text, TouchableOpacity } from 'react-native';

// Screens
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import PatientScreen from '../screens/PatientScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MisTurnos from '../screens/MisTurnos';
import MisEstudios from '../screens/MisEstudios'; // <--- AGREGADO

const Stack = createNativeStackNavigator();

/**
 * Main App Navigator
 * Controla el acceso a las pantallas según el estado de isAuthenticated
 */
export default function AppNavigator() {
  const { isAuthenticated, logout, user } = useAuth(); // Extraemos 'user' para el título

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0a28fa', // Ajustado al azul de tu gradiente de Login
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {!isAuthenticated ? (
          // Grupo de Pantallas de Autenticación
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          // Grupo de Pantallas Protegidas
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={({ navigation }) => ({
                title: user ? `${user.nombre} ${user.apellido}` : 'Inicio',
                headerRight: () => (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity 
                      onPress={() => navigation.navigate('Profile')} 
                      style={{ marginRight: 15 }}
                    >
                      <Text style={{ color: '#fff', fontSize: 14 }}>Perfil</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => logout()} 
                      style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: 5, borderRadius: 5 }}
                    >
                      <Text style={{ color: '#fff', fontSize: 14, fontWeight: 'bold' }}>Salir</Text>
                    </TouchableOpacity>
                  </View>
                ),
              })}
            />
            <Stack.Screen
              name="Patient"
              component={PatientScreen}
              options={{ title: 'Mis Datos' }}
            />
            <Stack.Screen
              name="Profile"
              component={ProfileScreen}
              options={{ title: 'Mi Perfil' }}
            />
            <Stack.Screen
              name="MisTurnos"
              component={MisTurnos}
              options={{ title: 'Mis Turnos' }}
            />
            <Stack.Screen
              name="MisEstudios"
              component={MisEstudios}
              options={{ title: 'Mis Estudios' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}