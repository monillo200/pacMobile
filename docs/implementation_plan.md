# Plan de Implementación: App Centro de Diagnóstico (Expo)

## Objetivo
Crear una aplicación móvil (compatible con Web y Móvil) para un Centro de Diagnóstico por Imágenes usando **Expo** y **React Native**. La app tendrá navegación fluida y animaciones atractivas.

## Tecnologías
- **Framework**: React Native (Expo)
- **Navegación**: Expo Router (File-based routing)
- **Estilos**: StyleSheet (Nativo) + Constantes de diseño
- **Animaciones**: `react-native-reanimated`
- **Iconos**: `@expo/vector-icons`

## Estructura de Archivos
El proyecto vivirá en el subdirectorio `imaging-center-app`.

### Configuración y Navegación
#### [NEW] app/_layout.js
Configurará el `Stack` o `Tabs` de navegación. Usaremos `Tabs` (pestañas inferiores) para una experiencia móvil clásica.
- Tab 1: Inicio (Home)
- Tab 2: Pacientes (Patients)
- Tab 3: Estudios (Scans)

### Pantallas
#### [NEW] app/index.js (Inicio)
- **Contenido**: Bienvenida al "Centro de Diagnóstico".
- **Animaciones**: 
  - Título entrando suavemente (FadeIn).
  - Botones de acción rápida con efecto de rebote al presionar.
  - Gradiente o imagen de fondo sutil.

#### [NEW] app/patients.js (Pacientes)
- **Contenido**: Lista scrolleable de pacientes ficticios.
- **Datos**: Avatar, Nombre, ID, Próxima Cita.
- **Interacción**: TouchableOpacity que lleva a detalles (mock).

#### [NEW] app/scans.js (Estudios/Imágenes)
- **Contenido**: Galería visual de "Rayos X" o "Resonancias" (imágenes de placeholder).
- **Diseño**: Grid layout.

## Verificación
1. Ejecutar `npx expo start --web` para validar la UI en el navegador del agente.
2. Comprobar navegación entre pestañas.
3. Verificar fluidez de animaciones.
4. Notificar al usuario para que escanee el QR desde su móvil.
