/**
 * Configuration file for API endpoints
 * Update BASE_URL with your PHP server IP address
 */

// TODO: Replace with your PHP server IP address
// Example: 'http://192.168.1.100' or 'http://your-domain.com'
export const BASE_URL = __DEV__
  ? 'http://localhost' // Development URL
  : 'https://your-production-url.com'; // Production URL

// API endpoints configuration
export const API_CONFIG = {
  BASE_URL,
  TIMEOUT: 30000, // 30 seconds
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

// You can also use environment variables if you prefer
// For Expo, you can use expo-constants or react-native-dotenv
// Example: import Constants from 'expo-constants';
// export const BASE_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost';
