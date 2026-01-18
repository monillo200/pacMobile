# 📱 Cómo Ver la App en tu Celular o Web

## 🚀 Inicio Rápido

### Opción 1: Modo Web (PC o Celular - Misma red)
```bash
npm run web:lan
```

Luego abre en tu navegador o celular:
- **PC**: `http://localhost:3000`
- **Celular**: `http://TU_IP_LOCAL:3000` (ejemplo: `http://192.168.1.100:3000`)

### Opción 2: Modo Túnel (Link Público - Cualquier red)
```bash
npm run web:tunnel
```

Copia el link que aparezca (ejemplo: `https://xxxx.ngrok-free.app`) y ábrelo en cualquier navegador o celular.

### Opción 3: Modo Normal (Solo PC)
```bash
npm run web
```

Abre `http://localhost:3000` en tu navegador.

## 📋 Obtener tu IP Local (Para modo LAN)

**Windows:**
```bash
ipconfig
```
Busca "IPv4 Address" en la sección de tu adaptador WiFi/Ethernet.

**Ejemplo:** Si tu IP es `192.168.1.100`, abre en el celular: `http://192.168.1.100:3000`

## ✅ Ventajas de esta Configuración

- ✅ **Puerto 3000** - Menos conflictos que 8081
- ✅ **Funciona en web y móvil** - Mismo código, misma app
- ✅ **Sin archivos .bat** - Solo comandos npm
- ✅ **Modo túnel** - Acceso desde cualquier red
- ✅ **Modo LAN** - Más rápido en red local

## 🔧 Solución de Problemas

**Si el puerto 3000 está ocupado:**
- Cierra otros servidores que usen ese puerto
- O cambia el puerto en `package.json` (ejemplo: `--port 3001`)

**Si no puedes acceder desde el celular:**
- Verifica que estés en la misma red WiFi (modo LAN)
- O usa modo túnel que funciona desde cualquier red
- Verifica que el firewall no esté bloqueando el puerto 3000
