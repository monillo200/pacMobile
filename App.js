import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { LogBox } from 'react-native';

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
  return (
    <AuthProvider>
      <AppNavigator />
      <StatusBar style="auto" />
    </AuthProvider>
  );
}
