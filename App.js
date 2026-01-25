import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { LogBox, ActivityIndicator, View } from 'react-native';
import { useFonts } from 'expo-font';

// Ignorar advertencias específicas de WebView en desarrollo
// Si no se ignoran, pueden generar errores en la compilación web
if (__DEV__) {
  LogBox.ignoreLogs([
    'Warning: `value` prop on `TextInput` should not be null.',
    'Non-serializable values were found in the navigation state.',
    'VirtualizedLists should never be nested inside plain ScrollViews with the same orientation because it can break virtualisation. '
  ]);
}

/**
 * Main App Component
 * Wrapped with AuthProvider for global authentication state
 * Uses AppNavigator for screen navigation
 */
export default function App() {
  const [fontsLoaded] = useFonts({
    'Neometric-Regular': require('./assets/fonts/Neometric-Regular.otf'),
    'Neometric-Bold': require('./assets/fonts/Neometric-Bold.otf'),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0047BB" />
      </View>
    );
  }

  return (
    <AuthProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
