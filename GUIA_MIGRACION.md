# 📋 Guía de Migración: HTML/JS/PHP → React Native

## 🔄 Cómo Trabajar conmigo para Migrar tus Archivos

### Paso 1: Comparte tus Archivos
Pásame tus archivos HTML, JS y PHP. Puedes:
- Pegar el código directamente
- Subir los archivos al proyecto
- Describir qué hace cada archivo

### Paso 2: Análisis y Migración
Yo haré:
1. **Analizar** la estructura y funcionalidad de tus archivos
2. **Crear** los equivalentes en React Native:
   - HTML → Componentes React Native
   - JavaScript → Hooks y funciones en React
   - PHP → Endpoints en `src/api/index.js`
3. **Sugerir** cambios al PHP si necesita:
   - Headers CORS
   - Formato JSON de salida
   - Estructura de respuesta

### Paso 3: Integración
- Conectar las pantallas con la navegación
- Usar los Custom Hooks para llamadas API
- Probar la funcionalidad

## 📐 Mapeo de Conceptos

### HTML → React Native

| HTML | React Native |
|------|--------------|
| `<div>` | `<View>` |
| `<p>`, `<span>`, `<h1>` | `<Text>` |
| `<input>` | `<TextInput>` |
| `<button>` | `<TouchableOpacity>` |
| `<img>` | `<Image>` |
| `<form>` | `<View>` con `onSubmit` |
| `onclick` | `onPress` |
| `class` | `style` (StyleSheet) |

### JavaScript → React

| JavaScript Vanilla | React Native |
|-------------------|--------------|
| `document.getElementById` | `useRef` o estado |
| `addEventListener` | Props (`onPress`, `onChange`) |
| `fetch()` | `apiClient` (Axios) |
| Variables globales | `useState`, `useContext` |
| Funciones | Componentes o Hooks |

### PHP → API Endpoints

| PHP | React Native |
|-----|--------------|
| `$_GET`, `$_POST` | Parámetros en función API |
| `echo json_encode()` | `return response.data` |
| Headers PHP | Configurado en `apiClient.js` |

## 🎯 Ejemplo de Migración

### HTML Original:
```html
<form id="loginForm">
  <input type="text" id="username" />
  <input type="password" id="password" />
  <button onclick="login()">Login</button>
</form>
```

### JavaScript Original:
```javascript
function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  fetch('/api/login.php', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  });
}
```

### PHP Original:
```php
<?php
$data = json_decode(file_get_contents('php://input'));
// Validar y responder
echo json_encode(['success' => true]);
?>
```

### React Native Equivalente:

**Pantalla (LoginScreen.js):**
```javascript
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const { mutate: loginUser, loading } = useMutation(login);

const handleLogin = () => {
  loginUser({ username, password });
};
```

**API (src/api/index.js):**
```javascript
export const login = async (credentials) => {
  const response = await apiClient.post('/api/login.php', credentials);
  return response.data;
};
```

## 📝 Checklist para Migración

Cuando me pases archivos, incluye:
- [ ] ¿Qué hace la pantalla/funcionalidad?
- [ ] ¿Qué datos necesita del usuario?
- [ ] ¿Qué datos muestra?
- [ ] ¿Qué endpoints PHP usa?
- [ ] ¿Hay validaciones especiales?

## 🚀 Próximos Pasos

1. **Pásame tus archivos** HTML/JS/PHP
2. **Yo creo** los equivalentes en React Native
3. **Te muestro** qué cambios necesita tu PHP (si los hay)
4. **Integramos** todo en las pantallas existentes

¡Listo para empezar! 🎉
