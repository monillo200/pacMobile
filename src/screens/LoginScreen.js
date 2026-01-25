import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, Linking, ActivityIndicator, SafeAreaView, Dimensions, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function LoginScreen({ navigation }) {
  const { login: authLogin } = useAuth();
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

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
        // ASEGURAMOS QUE EL OBJETO TENGA LOS CAMPOS QUE QUEREMOS VER
        const usuarioParaGuardar = {
          id: json.user.id,
          nombre: json.user.nombre,
          apellido: json.user.apellido,
          dni: json.user.dni,   // Viene del PHP corregido
          idemp: json.user.idemp // Viene del PHP corregido
        };

        authLogin(usuarioParaGuardar, json.token);
        //navigation.replace('Home');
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
    <SafeAreaView style={styles.fullScreen}>
      <LinearGradient colors={['#0047BB', '#001F52']} style={StyleSheet.absoluteFill} />

      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <View style={styles.loginCard}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/images/logoBlanco.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.subTitle}>Portal de Pacientes</Text>
          </View>

          <TextInput
            style={styles.input}
            placeholder="DNI"
            placeholderTextColor="rgba(255,255,255,0.6)"
            value={dni}
            onChangeText={setDni}
            keyboardType="numeric"
          />

          <View style={styles.passWrapper}>
            <TextInput
              style={styles.passInput}
              placeholder="CONTRASEÑA"
              placeholderTextColor="rgba(255,255,255,0.6)"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ paddingRight: 10 }}>
              <FontAwesome name={showPassword ? "eye" : "eye-slash"} size={20} color="#fff" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.btnIngresar} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="#0047BB" /> : <Text style={styles.btnText}>INGRESAR</Text>}
          </TouchableOpacity>

          <View style={styles.footerLinks}>
            <TouchableOpacity><Text style={styles.linkText}>REGISTRARSE</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.linkText}>RESTABLECER</Text></TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.whatsapp}
          onPress={() => Linking.openURL('https://api.whatsapp.com/send?phone=5493624880444')}
        >
          <FontAwesome name="whatsapp" size={35} color="#fff" />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fullScreen: { flex: 1 },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loginCard: {
    width: isWeb ? 450 : '85%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 40,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logoImage: {
    width: 180,
    height: 100,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8
  },
  subTitle: {
    fontSize: 18,
    color: '#fff',
    opacity: 0.9,
    marginTop: 0,
    fontWeight: '500',
    fontFamily: 'Neometric-Regular'
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    padding: 18,
    color: '#fff',
    fontSize: 16,
    marginBottom: 15,
    fontFamily: 'Neometric-Regular'
  },
  passWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
    marginBottom: 30
  },
  passInput: {
    flex: 1,
    padding: 18,
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Neometric-Regular'
  },
  btnIngresar: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 35,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3.84,
  },
  btnText: {
    color: '#0047BB',
    fontWeight: 'bold',
    fontSize: 18,
    fontFamily: 'Neometric-Bold'
  },
  footerLinks: { flexDirection: 'row', justifyContent: 'space-between' },
  linkText: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.8,
    fontFamily: 'Neometric-Regular'
  },
  whatsapp: {
    position: 'absolute', bottom: 30, right: 30,
    backgroundColor: '#25D366', width: 65, height: 65,
    borderRadius: 35, justifyContent: 'center', alignItems: 'center',
    elevation: 5
  }
});