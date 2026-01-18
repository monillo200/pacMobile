import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { useAuth } from '../context/AuthContext';
import { useMutation } from '../hooks/useApi';
import { styles } from './LoginScreen.styles';

// import { login } from '../api'; // Descomentar cuando tengas el endpoint

export default function LoginScreen({ navigation }) {
  const { login: authLogin } = useAuth();
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isDniFocused, setIsDniFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // Modal states
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [showAcceptTermsModal, setShowAcceptTermsModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showLoadingModal, setShowLoadingModal] = useState(false);

  // Register modal state
  const [registerDocument, setRegisterDocument] = useState('');
  const [acceptConditions, setAcceptConditions] = useState(false);

  // Reset password modal state
  const [resetDocument, setResetDocument] = useState('');

  // TODO: Conectar con API real cuando tengas los endpoints PHP
  // const { mutate: loginUser, loading: loginLoading } = useMutation(login);
  // const { mutate: registerUser, loading: registerLoading } = useMutation(registerApiFunction);
  // const { mutate: acceptTermsUser, loading: acceptTermsLoading } = useMutation(acceptTermsApiFunction);
  // const { mutate: resetPasswordUser, loading: resetPasswordLoading } = useMutation(resetPasswordApiFunction);

  // const handleLogin = async () => {
  //   if (!dni.trim() || !password.trim()) {
  //     Alert.alert('Error', 'Por favor, ingresa DNI y contraseña.');
  //     return;
  //   }

  //   setShowLoadingModal(true);

  //   try {
  //     // Simulación de llamada a API
  //     const response = await new Promise(resolve => setTimeout(() => {
  //       if (dni === '123' && password === 'pass') {
  //         resolve({
  //           id: 1,
  //           username: dni,
  //           name: 'Usuario de Prueba',
  //           email: 'test@example.com',
  //           lAcepto: 1 // Términos aceptados
  //         });
  //       } else if (dni === '456' && password === 'pass') {
  //         resolve({
  //           id: 2,
  //           username: dni,
  //           name: 'Usuario No Acepto',
  //           email: 'noacepto@example.com',
  //           lAcepto: 0 // Términos no aceptados
  //         });
  //       } else {
  //         resolve(null);
  //       }
  //     }, 2000));

  //     if (response && response.lAcepto === 0) {
  //       setShowLoadingModal(false);
  //       setDni(dni); // Mantener DNI para el modal de condiciones
  //       setShowAcceptTermsModal(true);
  //       return;
  //     }

  //     if (response) {
  //       authLogin(response);
  //       Alert.alert('Éxito', 'Inicio de sesión exitoso!');
  //       navigation.replace('Home');
  //     } else {
  //       Alert.alert('Error', 'DNI o contraseña incorrectos.');
  //     }
  //   } catch (error) {
  //     Alert.alert('Error', 'Ocurrió un error al iniciar sesión.');
  //   } finally {
  //     setShowLoadingModal(false);
  //   }
  // };
const handleLogin = async () => {
    if (!dni.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor, ingresa DNI y contraseña.');
      return;
    }

    setShowLoadingModal(true);

    try {
      const response = await fetch('https://pacientes.icrrportal.com.ar/api/apiLogin.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bandera: 'INGRESO',
          txtUsuario: dni,
          txtClave: password
        }),
      });

      const json = await response.json();

      if (json.status === 'success') {
        // json.user contiene: id, nombre, apellido, doc, idemp, link
        authLogin(json.user); 
        Alert.alert('Éxito', `Bienvenido/a ${json.user.nombre}`);
        navigation.replace('Home');
      } else {
        // Manejo de errores específicos del PHP (NC, NR, NA)
        if (json.code === 'NA') {
          setDni(dni); 
          setShowAcceptTermsModal(true);
        } else {
          Alert.alert('Error', json.message || 'DNI o contraseña incorrectos.');
        }
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo conectar con el servidor.');
    } finally {
      setShowLoadingModal(false);
    }
  };
  const handleRegister = () => {
    setShowRegisterModal(true);
  };

  const handleResetPassword = () => {
    setShowResetPasswordModal(true);
  };

  // Register Modal Handlers
  // const handleRegisterAccept = async () => {
  //   if (!registerDocument.trim()) {
  //     Alert.alert('Error', 'Por favor, ingresa tu documento.');
  //     return;
  //   }
  //   if (!acceptConditions) {
  //     Alert.alert('Error', 'Debes aceptar los términos y condiciones.');
  //     return;
  //   }

  //   setShowLoadingModal(true);

  //   try {
  //     // Simulación de registro
  //     await new Promise(resolve => setTimeout(resolve, 2000));
  //     Alert.alert('Éxito', 'Registro completo. Tu clave ha sido enviada por mail.');
  //     setShowRegisterModal(false);
  //     setRegisterDocument('');
  //     setAcceptConditions(false);
  //   } catch (error) {
  //     Alert.alert('Error', 'Ocurrió un error en el registro.');
  //   } finally {
  //     setShowLoadingModal(false);
  //   }
  // };
const handleRegisterAccept = async () => {
    if (!registerDocument.trim()) {
      Alert.alert('Error', 'Por favor, ingresa tu documento.');
      return;
    }
    setShowLoadingModal(true);

    try {
      const response = await fetch('https://pacientes.icrrportal.com.ar/api/apiLogin.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bandera: 'REGISTRO',
          txtDocumento: registerDocument
        }),
      });

      const json = await response.json();

      if (json.status === 'success' || json.status === 'warning') {
        Alert.alert('Resultado', json.message);
        setShowRegisterModal(false);
        setRegisterDocument('');
      } else {
        Alert.alert('Error', json.message);
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión al registrar.');
    } finally {
      setShowLoadingModal(false);
    }
  };
  const handleRegisterCancel = () => {
    setShowRegisterModal(false);
    setRegisterDocument('');
    setAcceptConditions(false);
  };

  // Accept Terms Modal Handlers
  const handleAcceptTerms = async () => {
    if (!acceptConditions) {
      Alert.alert('Error', 'Debes aceptar los términos y condiciones.');
      return;
    }

    setShowLoadingModal(true);

    try {
      // Simulación de aceptar términos
      await new Promise(resolve => setTimeout(resolve, 2000));
      Alert.alert('Éxito', 'Gracias, será redirigido al portal!');
      setShowAcceptTermsModal(false);
      setAcceptConditions(false);
      handleLogin(); // Reintentar login después de aceptar
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error al aceptar las condiciones.');
    } finally {
      setShowLoadingModal(false);
    }
  };

  const handleCancelAcceptTerms = () => {
    setShowAcceptTermsModal(false);
    setAcceptConditions(false);
    setDni('');
    setPassword('');
  };

  // Reset Password Modal Handlers
  // const handleResetPasswordAccept = async () => {
  //   if (!resetDocument.trim()) {
  //     Alert.alert('Error', 'Por favor, ingresa tu documento.');
  //     return;
  //   }

  //   setShowLoadingModal(true);

  //   try {
  //     // Simulación de restablecer contraseña
  //     await new Promise(resolve => setTimeout(resolve, 2000));
  //     Alert.alert('Éxito', 'Tu clave ha sido restablecida y enviada por mail.');
  //     setShowResetPasswordModal(false);
  //     setResetDocument('');
  //   } catch (error) {
  //     Alert.alert('Error', 'Ocurrió un error al restablecer la clave.');
  //   } finally {
  //     setShowLoadingModal(false);
  //   }
  // };
const handleResetPasswordAccept = async () => {
    if (!resetDocument.trim()) {
      Alert.alert('Error', 'Por favor, ingresa tu documento.');
      return;
    }
    setShowLoadingModal(true);

    try {
      const response = await fetch('https://pacientes.icrrportal.com.ar/api/apiLogin.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bandera: 'CLAVE',
          txtDocumentoReestablecer: resetDocument
        }),
      });

      const json = await response.json();

      if (json.status === 'success') {
        Alert.alert('Éxito', json.message);
        setShowResetPasswordModal(false);
        setResetDocument('');
      } else {
        Alert.alert('Error', json.message);
      }
    } catch (error) {
      Alert.alert('Error', 'Error de conexión al restablecer.');
    } finally {
      setShowLoadingModal(false);
    }
  };
  const handleResetPasswordCancel = () => {
    setShowResetPasswordModal(false);
    setResetDocument('');
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0a28fa', '#030e59', '#0a28fa', '#030e59']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}>

        {/* Header Links */}
        <View style={styles.headerLinks}>
          <TouchableOpacity onPress={() => Alert.alert('Navegar', 'Portal Entidad')}>
            <Text style={styles.headerLinkText}>Entidad</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Alert.alert('Navegar', 'Portal Derivante')}>
            <Text style={styles.headerLinkText}>Derivante</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.logoContainer}>
          <Text style={styles.logo}>PAC</Text>
          <Text style={styles.title}>Portal de Pacientes</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput
            style={[styles.input, isDniFocused && styles.inputFocused]}
            placeholder="DNI"
            placeholderTextColor="rgba(255, 255, 255, 0.7)"
            value={dni}
            onChangeText={setDni}
            keyboardType="numeric"
            autoCapitalize="none"
            onFocus={() => setIsDniFocused(true)}
            onBlur={() => setIsDniFocused(false)}
          />

          <View style={[styles.passwordInputContainer, isPasswordFocused && styles.inputFocused]}>
            <TextInput
              style={styles.passwordInput}
              placeholder="CONTRASEÑA"
              placeholderTextColor="rgba(255, 255, 255, 0.7)"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              onFocus={() => setIsPasswordFocused(true)}
              onBlur={() => setIsPasswordFocused(false)}
            />
            <TouchableOpacity
              style={styles.togglePassword}
              onPress={() => setShowPassword(!showPassword)}
            >
              <FontAwesome name={showPassword ? "eye" : "eye-slash"} size={20} color="rgba(255, 255, 255, 0.7)" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>INGRESAR</Text>
          </TouchableOpacity>

          <View style={styles.secondaryButtonsContainer}>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleRegister}>
              <Text style={styles.secondaryButtonText}>REGISTRARSE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleResetPassword}>
              <Text style={styles.secondaryButtonText}>RESTABLECER</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Video y WhatsApp - Simulación para web */} 
        {Platform.OS === 'web' && (
          <View style={styles.videoContainer}>
            <WebView
              style={{ width: '100%', height: '100%' }}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              source={{ uri: 'https://www.youtube.com/embed/fK4nlppe-o0?si=JvGML1nyL5dzRfcu' }}
            />
          </View>
        )}

        <TouchableOpacity
          style={styles.whatsappButton}
          onPress={() => Linking.openURL('https://api.whatsapp.com/send?phone=5493624880444')}
        >
          <FontAwesome name="whatsapp" size={30} color="#fff" />
        </TouchableOpacity>

      </KeyboardAvoidingView>

      {/* Modales */}
      {/* Modal Registro */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showRegisterModal}
        onRequestClose={handleRegisterCancel}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Registrarse en el Portal</Text>
            <Text style={styles.modalText}>
              Para completar el registro, debe aceptar los <Text style={{ fontWeight: 'bold' }}>TÉRMINOS Y CONDICIONES</Text>.
              Le enviaremos su contraseña por correo.
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ingrese su documento sin puntos"
              placeholderTextColor="#999"
              value={registerDocument}
              onChangeText={setRegisterDocument}
              keyboardType="numeric"
            />
            <View style={styles.checkboxContainer}>
              <TouchableOpacity onPress={() => setAcceptConditions(!acceptConditions)} style={[styles.checkbox, acceptConditions && styles.checkboxChecked]}>
                {acceptConditions && <FontAwesome name="check" size={15} color="#fff" />}
              </TouchableOpacity>
              <Text style={styles.checkboxText}>Acepto los términos y condiciones</Text>
              <TouchableOpacity onPress={() => Linking.openURL('https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=&ved=2ahUKEwjTzK_1q8XGAxUSr5UCHR_kDRsQFnoECA8QAQ&url=https%3A%2F%2Fwww.ejemplo.com%2Fterminos.pdf&usg=AOvVaw2s_0_0_0_0_0')} style={{ marginLeft: 5 }}>
                <Text style={{ color: '#00b8d4', textDecorationLine: 'underline' }}>Visualizar Texto</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, (!acceptConditions || !registerDocument.trim()) && { opacity: 0.5 }]}
                onPress={handleRegisterAccept}
                disabled={!acceptConditions || !registerDocument.trim()}
              >
                <Text style={styles.modalButtonText}>ACEPTAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCancel]} onPress={handleRegisterCancel}>
                <Text style={styles.modalButtonText}>CANCELAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Modal Acepto Condiciones (después del login si no aceptó) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showAcceptTermsModal}
        onRequestClose={handleCancelAcceptTerms}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Aceptar Términos y Condiciones</Text>
            <Text style={styles.modalText}>
              Estimado Paciente, debido al cambio de Normativas, para continuar con el ingreso al Portal, debe aceptar los <Text style={{ fontWeight: 'bold' }}>TÉRMINOS Y CONDICIONES</Text>.
            </Text>
            <View style={styles.checkboxContainer}>
              <TouchableOpacity onPress={() => setAcceptConditions(!acceptConditions)} style={[styles.checkbox, acceptConditions && styles.checkboxChecked]}>
                {acceptConditions && <FontAwesome name="check" size={15} color="#fff" />}
              </TouchableOpacity>
              <Text style={styles.checkboxText}>Acepto los términos y condiciones</Text>
              <TouchableOpacity onPress={() => Linking.openURL('https://www.google.com/url?sa=t&rct=j&q=&esrc=s&source=web&cd=&ved=2ahUKEwjTzK_1q8XGAxUSr5UCHR_kDRsQFnoECA8QAQ&url=https%3A%2F%2Fwww.ejemplo.com%2Fterminos.pdf&usg=AOvVaw2s_0_0_0_0_0')} style={{ marginLeft: 5 }}>
                <Text style={{ color: '#00b8d4', textDecorationLine: 'underline' }}>Visualizar Texto</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, !acceptConditions && { opacity: 0.5 }]}
                onPress={handleAcceptTerms}
                disabled={!acceptConditions}
              >
                <Text style={styles.modalButtonText}>ACEPTAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCancel]} onPress={handleCancelAcceptTerms}>
                <Text style={styles.modalButtonText}>CANCELAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Modal Reestablecer Clave */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showResetPasswordModal}
        onRequestClose={handleResetPasswordCancel}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Restablecer Clave</Text>
            <Text style={styles.modalText}>
              Ingresa tu documento para restablecer tu clave. Te enviaremos una nueva por correo.
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ingrese su documento sin puntos"
              placeholderTextColor="#999"
              value={resetDocument}
              onChangeText={setResetDocument}
              keyboardType="numeric"
            />
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, !resetDocument.trim() && { opacity: 0.5 }]}
                onPress={handleResetPasswordAccept}
                disabled={!resetDocument.trim()}
              >
                <Text style={styles.modalButtonText}>ACEPTAR</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.modalButtonCancel]} onPress={handleResetPasswordCancel}>
                <Text style={styles.modalButtonText}>CANCELAR</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Modal de Carga */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showLoadingModal}
        onRequestClose={() => {}} // Bloquear cierre manual
      >
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Procesando, aguarde por favor ...</Text>
        </View>
      </Modal>

    </View>
  );
}