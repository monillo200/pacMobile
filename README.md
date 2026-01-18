# PAC Mobile Expo

Aplicación móvil desarrollada con React Native (Expo) para conectar con backend PHP.

## Stack Tecnológico

- **Frontend**: Expo (SDK 54), React Navigation, Axios
- **Backend**: PHP (MySQL/MariaDB, SQL, Oracle)
- **Estado**: React Context API + Custom Hooks

## Estructura del Proyecto

```
src/
├── api/              # Cliente Axios y endpoints
│   ├── apiClient.js  # Cliente configurado con manejo de errores
│   └── index.js      # Funciones de API centralizadas
├── components/       # Componentes reutilizables
├── screens/          # Pantallas principales
├── hooks/            # Custom Hooks (useApi, useMutation)
├── context/          # Context API (Auth, etc.)
└── config/           # Configuración (BASE_URL, etc.)
```

## Configuración

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar BASE_URL:**
   - Edita `src/config/config.js`
   - Actualiza `BASE_URL` con la IP de tu servidor PHP
   - Ejemplo: `'http://192.168.1.100'`

3. **Iniciar la aplicación:**
```bash
npm start
```

## Uso del Cliente API

```javascript
import apiClient from './src/api/apiClient';
import { getErrorMessage } from './src/api/apiClient';

// Ejemplo de uso
try {
  const response = await apiClient.get('/api/endpoint.php');
  console.log(response.data);
} catch (error) {
  const message = getErrorMessage(error);
  console.error(message);
}
```

## Custom Hooks

### useApi
```javascript
import { useApi } from './src/hooks/useApi';
import { getPatientData } from './src/api';

const { data, loading, error, refetch } = useApi(
  () => getPatientData(patientId),
  [patientId]
);
```

### useMutation
```javascript
import { useMutation } from './src/hooks/useApi';
import { login } from './src/api';

const { mutate, loading, error } = useMutation(login);

// Llamar mutate cuando sea necesario
await mutate({ username, password });
```

## Próximos Pasos

1. Crear pantallas de navegación
2. Implementar autenticación completa
3. Conectar con endpoints PHP específicos
4. Agregar componentes UI reutilizables
