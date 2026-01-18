/**
 * Centralización de funciones para interactuar con la API del backend.
 * Usa el apiClient configurado en apiClient.js
 */

import apiClient from './apiClient';

// Ejemplo: Función de login (descomentar y adaptar cuando se defina el endpoint PHP)
export const login = async (dni, password) => {
  try {
    // const response = await apiClient.post('/auth/login', { dni, password });
    // return response.data;
    // Simulación de respuesta exitosa
    if (dni === '123' && password === 'pass') {
      return { user: { id: 1, name: 'Usuario Demo', username: dni }, token: 'fake-token' };
    } else if (dni === '456' && password === 'pass') {
      // Simulación para usuario que necesita aceptar términos
      return { user: { id: 2, name: 'Usuario No Acepto', username: dni, lAcepto: 0 }, token: 'fake-token' };
    } else {
      throw new Error('Credenciales inválidas');
    }
  } catch (error) {
    throw error;
  }
};

// Puedes agregar más funciones aquí (ej: registro, obtener datos de paciente, etc.)

// Ejemplo: Función para obtener datos de paciente
export const getPatientData = async (patientId) => {
  try {
    const response = await apiClient.get(`/patients/${patientId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Placeholder para la función de cambio de clave
export const changePassword = async (currentPassword, newPassword) => {
  try {
    // const response = await apiClient.post('/users/change-password', { currentPassword, newPassword });
    // return response.data;
    // Simulación
    console.log('Cambiando clave de', currentPassword, 'a', newPassword);
    return { success: true, message: 'Clave cambiada exitosamente.' };
  } catch (error) {
    throw error;
  }
};
