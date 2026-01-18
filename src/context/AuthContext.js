
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null); // TOKEN SOLO EN MEMORIA RAM
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Al abrir la App, recuperamos solo datos básicos (DNI)
  useEffect(() => {
    const checkSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
        // IMPORTANTE: Al arrancar, token es null e isAuthenticated es false.
        // Esto obliga a pasar por el Login siempre.
      } catch (error) {
        console.error("Error al cargar persistencia:", error);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);

  // 2. Función para iniciar sesión (recibe el token del nuevo PHP)
  const login = async (userData, userToken) => {
    setUser(userData);
    setToken(userToken); // Guardamos el token en el estado global
    setIsAuthenticated(true);
    
    // Guardamos en el teléfono SOLO los datos del usuario, NO el token.
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error("Error al guardar DNI:", error);
    }
  };

  // 3. Función para cerrar sesión
  const logout = async () => {
    setUser(null);
    setToken(null); // Limpiamos el token
    setIsAuthenticated(false);
    
    // Borramos los datos persistentes
    try {
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error("Error al borrar la sesión:", error);
    }
  };

  const value = {
    user,
    token, // Ahora el token está disponible para cualquier petición API
    isAuthenticated,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

// import React, { createContext, useState, useContext, useEffect } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// /**
//  * Authentication Context
//  * Maneja el estado global de autenticación y la persistencia del DNI
//  */

// const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   // 1. Al abrir la App, buscamos si hay un usuario guardado previamente
//   useEffect(() => {
//     const checkSession = async () => {
//       try {
//         const storedUser = await AsyncStorage.getItem('user');
//         if (storedUser) {
//           // Cargamos los datos (DNI, Nombre, etc.) en el estado
//           setUser(JSON.parse(storedUser));
          
//           // MANTENEMOS isAuthenticated en FALSE
//           // Esto obliga a que la App muestre el Login y pida la clave siempre.
//           setIsAuthenticated(false);
//         }
//       } catch (error) {
//         console.error("Error al cargar la sesión:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     checkSession();
//   }, []);

//   // 2. Función para iniciar sesión (se llama desde LoginScreen)
//   const login = async (userData) => {
//     setUser(userData);
//     setIsAuthenticated(true);
    
//     // Guardamos los datos en el teléfono para recordar el DNI la próxima vez
//     try {
//       await AsyncStorage.setItem('user', JSON.stringify(userData));
//     } catch (error) {
//       console.error("Error al guardar la sesión:", error);
//     }
//   };

//   // 3. Función para cerrar sesión
//   const logout = async () => {
//     setUser(null);
//     setIsAuthenticated(false);
    
//     // Borramos los datos del teléfono
//     try {
//       await AsyncStorage.removeItem('user');
//     } catch (error) {
//       console.error("Error al borrar la sesión:", error);
//     }
//   };

//   const value = {
//     user,
//     isAuthenticated,
//     isLoading,
//     login,
//     logout,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth debe ser usado dentro de un AuthProvider');
//   }
//   return context;
// };