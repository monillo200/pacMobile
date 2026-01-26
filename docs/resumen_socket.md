# Resumen: Implementación de Chat con Socket.io (PAC Mobile)

Este documento detalla los pasos para poner en marcha el módulo de chat en tiempo real.

## 📁 Archivos Creados

1.  **Servidor (Backend)**
    *   Ubicación: `pacMobile/backend_chat/server.js`
    *   Tecnología: Node.js + Express + Socket.io

2.  **App (Frontend)**
    *   Ubicación: `src/screens/ChatScreen.js`
    *   Tecnología: React Native + socket.io-client

---

## 🚀 Pasos para Ejecutar

### 1. Preparar el Servidor Backend

Abre una terminal en la carpeta `backend_chat` y ejecuta:

```bash
cd backend_chat

# 1. Inicializar proyecto (si no existe package.json)
npm init -y

# 2. Instalar dependencias del servidor
npm install express socket.io

# 3. Arrancar el servidor
node server.js
```

Verás un mensaje: `🚀 Servidor chat listo en puerto 3000`.

---

### 2. Preparar la App (Frontend)

En otra terminal, en la raíz de tu proyecto `pacMobile`:

```bash
# 1. Instalar cliente socket.io para React Native
npm install socket.io-client

# 2. (Opcional) Si da error de conexión, asegura instalar versión compatible
# npm install socket.io-client@4.7.2
```

---

### 3. Configuración de IP (CRÍTICO)

Para que el celular/emulador vea a tu PC, **NO uses localhost**.

1.  Abre una terminal y escribe `ipconfig` (Windows) o `ifconfig` (Mac/Linux).
2.  Busca la **Dirección IPv4** (ejemplo: `192.168.1.15`).
3.  Edita `src/screens/ChatScreen.js`:
    ```javascript
    const SOCKET_URL = 'http://192.168.1.15:3000'; // <--- Pon TU IP aquí
    ```

---

## 🧪 Cómo Probar

1.  Inicia el servidor (`node server.js` en `backend_chat`).
2.  Inicia la app (`npm run android`).
3.  Navega a la pantalla de Chat (debes agregarla a tu navegación o botón temporal).
4.  Escribe un mensaje.
    *   Deberías verlo aparecer en el chat.
    *   En la terminal del servidor verás: `📩 Mensaje: ...`.

## ⚠️ Solución de Problemas Comunes

*   **Error "Network Error" / Sin conexión**:
    *   IP incorrecta.
    *   Firewall de Windows bloqueando el puerto 3000 (Permitir Node.js en Firewall).
    *   Celular y PC en redes WiFi diferentes.

*   **Socket desconectado continuamente**:
    *   Versiones incompatibles de `socket.io` (servidor) y `socket.io-client` (app). Intenta usar la misma versión mayor (v4) en ambos.
