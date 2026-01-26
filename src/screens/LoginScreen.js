import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, Linking, ActivityIndicator, Dimensions, StyleSheet, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function LoginScreen({ navigation }) {
  const { login: authLogin } = useAuth();
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  // Estados para manejar el foco de los inputs y dar feedback visual
  const [focusedInput, setFocusedInput] = useState(null);

  const handleLogin = async () => {
    if (!dni.trim() || !password.trim()) {
      Alert.alert('Error', 'Ingresa DNI y contraseña.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('https://pacientes.icrrportal.com.ar/api/apiLoginToken.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bandera: 'INGRESO', txtUsuario: dni, txtClave: password }),
      });
      const json = await response.json();

      if (json.status === 'success') {
        const usuarioParaGuardar = {
          id: json.user.id,
          nombre: json.user.nombre,
          apellido: json.user.apellido,
          dni: json.user.dni,
          idemp: json.user.idemp
        };

        authLogin(usuarioParaGuardar, json.token);
      } else {
        Alert.alert('Error', json.message || 'Error de acceso.');
      }
    } catch (e) {
      Alert.alert('Error', 'Falla de conexión.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <View style={styles.fullScreen}>
      <StatusBar style="light" />
      {/* Fondo Degradado Azul Original (Pantone-like) */}
      <LinearGradient colors={['#0044cc', '#002a80']} style={StyleSheet.absoluteFill} />

      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.flexContainer}>
            <View style={styles.loginCard}>

              {/* Logo y Título: FULL OPACIDAD (Normal, visible y claro) */}
              <View style={styles.logoContainer}>
                <Image
                  source={require('../../assets/images/logoBlanco.png')}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
                <Text style={styles.subTitle}>Portal de Pacientes</Text>
              </View>

              {/* INPUTS: Fondo BLANCO semitransparente (0.2) para que resalten como "cajas para escribir" (Abuelos OK) */}
              <TextInput
                style={[
                  styles.input,
                  focusedInput === 'dni' && styles.inputFocused
                ]}
                placeholder="DNI"
                placeholderTextColor="rgba(255,255,255,0.8)"
                value={dni}
                onChangeText={setDni}
                keyboardType="numeric"
                onFocus={() => setFocusedInput('dni')}
                onBlur={() => setFocusedInput(null)}
              />

              <View style={[
                styles.passWrapper,
                focusedInput === 'pass' && styles.inputFocused
              ]}>
                <TextInput
                  style={styles.passInput}
                  placeholder="CONTRASEÑA"
                  placeholderTextColor="rgba(255,255,255,0.8)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  onFocus={() => setFocusedInput('pass')}
                  onBlur={() => setFocusedInput(null)}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ paddingRight: 15 }}>
                  <FontAwesome name={showPassword ? "eye" : "eye-slash"} size={20} color="#fff" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.btnIngresar}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.7}
              >
                {loading ? <ActivityIndicator color="#0044cc" /> : <Text style={styles.btnText}>INGRESAR</Text>}
              </TouchableOpacity>

              <View style={styles.footerLinks}>
                <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Text style={styles.linkText}>REGISTRARSE</Text>
                </TouchableOpacity>
                <TouchableOpacity hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Text style={styles.linkText}>RESTABLECER</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={styles.whatsapp}
              onPress={() => Linking.openURL('https://api.whatsapp.com/send?phone=5493624880444')}
              activeOpacity={0.8}
            >
              <FontAwesome name="whatsapp" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1, backgroundColor: '#002a80' },
  flexContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-around', // Distribuye espacio automáticamente entre el Card y el WhatsApp
    alignItems: 'center',
    paddingVertical: 20
  },
  container: { flex: 1 }, // Deprecated but kept to avoid break if referenced elsewhere unintentionally, though new code uses inline style or ScrollView
  loginCard: {
    width: isWeb ? 400 : '90%',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'stretch',
    // backgroundColor: 'red' // debug
  },
  logoContainer: { alignItems: 'center', marginBottom: 60, opacity: 0.4 }, // Separación aumentada
  logoImage: {
    width: 180,
    height: 100,
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '600',
    marginTop: 10
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.35)', // Aumentado para mayor visibilidad
    borderRadius: 8,
    padding: 12, // Padding reducido
    color: '#fff',
    fontSize: 26,
    marginBottom: 20,
    ...Platform.select({
      web: { outlineStyle: 'none' }
    })
  },
  inputFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)', // Más blanco al enfocar
  },
  passWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.35)', // Aumentado para consistencia
    borderRadius: 8,
    marginBottom: 40,
    ...Platform.select({
      web: { outlineStyle: 'none' }
    })
  },
  passInput: { flex: 1, padding: 12, color: '#fff', fontSize: 26 }, // Padding reducido
  btnIngresar: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  btnText: {
    color: '#0044cc',
    fontWeight: '800',
    fontSize: 21, // Aumentado
    letterSpacing: 1
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10
  },
  linkText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.9,
    textDecorationLine: 'none'
  },
  whatsapp: {
    // Sin margins fijos, dejamos que flex lo posicione
    alignSelf: 'center',
    backgroundColor: '#25D366',
    width: 50, height: 50,
    borderRadius: 25,
    justifyContent: 'center', alignItems: 'center',
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  }
});