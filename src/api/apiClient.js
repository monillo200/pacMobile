import axios from 'axios';
import { API_CONFIG } from '../config/config';

/**
 * Axios client configured for PHP backend communication
 * Handles errors, timeouts, and network issues
 */

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

/**
 * Request interceptor - Add auth tokens or custom headers here
 */
apiClient.interceptors.request.use(
  (config) => {
    // Add authentication token if available
    // const token = getAuthToken(); // Implement your token retrieval
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    
    // Log request in development
    if (__DEV__) {
      console.log('API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
      });
    }
    
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - Handle errors globally
 */
apiClient.interceptors.response.use(
  (response) => {
    // Log response in development
    if (__DEV__) {
      console.log('API Response:', {
        status: response.status,
        url: response.config.url,
      });
    }
    
    return response;
  },
  (error) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status (4xx, 5xx)
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          console.error('Bad Request:', data);
          break;
        case 401:
          console.error('Unauthorized - Token may be expired');
          // Handle logout or token refresh here
          break;
        case 403:
          console.error('Forbidden - Access denied');
          break;
        case 404:
          console.error('Not Found - Endpoint does not exist');
          break;
        case 500:
          console.error('Server Error (500):', data);
          break;
        case 502:
          console.error('Bad Gateway - Server is down');
          break;
        case 503:
          console.error('Service Unavailable');
          break;
        default:
          console.error(`HTTP Error ${status}:`, data);
      }
      
      // Return formatted error
      return Promise.reject({
        message: data?.message || `Error ${status}: ${error.message}`,
        status,
        data: data || null,
        isNetworkError: false,
      });
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error - No response from server:', error.request);
      
      return Promise.reject({
        message: 'No se pudo conectar con el servidor. Verifica tu conexión a internet.',
        status: null,
        data: null,
        isNetworkError: true,
      });
    } else {
      // Error setting up the request
      console.error('Request Setup Error:', error.message);
      
      return Promise.reject({
        message: error.message || 'Error desconocido al realizar la petición',
        status: null,
        data: null,
        isNetworkError: false,
      });
    }
  }
);

/**
 * Helper function to handle API errors in components
 * @param {Error} error - Error object from API call
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  if (error.isNetworkError) {
    return 'Error de conexión. Por favor, verifica tu internet.';
  }
  
  if (error.status === 500) {
    return 'Error del servidor. Por favor, intenta más tarde.';
  }
  
  return error.message || 'Ocurrió un error inesperado.';
};

export default apiClient;
