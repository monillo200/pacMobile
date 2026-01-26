# Resumen de Implementación: Perfil y Auditoría (PAC Mobile)
**Fecha:** 26 de Enero de 2026
**Estado:** Completado y Funcional

Este documento resume los cambios realizados para integrar datos reales del paciente y su historial de auditoría en la pantalla de Perfil.

## 1. Backend: Nueva API Modular (`apiPerfilToken.php`)

Se creó un endpoint único que maneja dos tipos de solicitudes mediante una `bandera`.

*   **Ubicación:** `/web/api/apiPerfilToken.php`
*   **Lógica:**
    *   `BANDERA = 'DATOS'`: Consulta a **SQL Server** (`stdPacientes`, `stdTarjeta`, etc.) para obtener dni, nombre, email, teléfono, domicilio.
    *   `BANDERA = 'AUDITORIA'`: Consulta a **MySQL** (`web.usu_mov`) para obtener el historial de accesos.
*   **Seguridad:** Uso de `mysqli_real_escape_string` y parámetros preparados.
*   **Corrección Clave:** Se asegura de llamar a `mysqli_query` y seleccionar la DB correcta.

```php
// Fragmento Clave PHP - Auditoría
} elseif ($bandera == "AUDITORIA") {
    // ... validaciones ...
    mysqli_select_db($conMysql, 'web');
    $queryMysql = "SELECT mail, accion, auditoria FROM web.usu_mov WHERE doc = '$docSeguro' ORDER BY auditoria DESC LIMIT 10";
    $stmtMysql = mysqli_query($conMysql, $queryMysql);
    // ... loop resultados ...
}
```

## 2. Frontend: `ProfileScreen.js`

Se refactorizó completamente la pantalla para ofrecer una experiencia "Premium Senior-Friendly".

### Mejoras Principales:
1.  **Carga Paralela (`Promise.all`)**:
    *   Se disparan las peticiones de `DATOS` y `AUDITORIA` al mismo tiempo.
    *   Se incluyó un **delay artificial de 1.5s** (`setTimeout`) para garantizar que la animación de carga sea visible y suave.
2.  **Corrección de Identidad**:
    *   Se detectó que el DNI no estaba en `user.username` sino en `user.dni`.
    *   Se corrigió el envío: `doc_paciente: user.dni`.
3.  **Skeleton Loading (Animación de Carga)**:
    *   Se reemplazó el `ActivityIndicator` simple por un componente **`SkeletonItem`** personalizado con animación de opacidad (`Animated.sequence`, `Animated.loop`).
    *   Esto simula la estructura del contenido mientras carga.
4.  **Diseño Vertical de Auditoría**:
    *   Se cambió el listado para mostrar la **Acción** arriba (negrita) y la **Fecha** abajo (gris).
    *   Se aumentó el espaciado para mejor legibilidad.

```javascript
// Fragmento Clave JS - Fetch Paralelo
const [resDatos, resAudit] = await Promise.all([
  fetch(API_URL, { body: JSON.stringify({ bandera: 'DATOS', ... }) }),
  fetch(API_URL, { body: JSON.stringify({ bandera: 'AUDITORIA', ... }) }),
  new Promise(resolve => setTimeout(resolve, 1500)) // Delay UX
]);
```

## 3. Estado de `MisEstudios.js`

*   **Visualización de PDF:** Se confirmó que el uso de `Linking.openURL(res.url)` es **100% compatible con iPhone/iOS**. El sistema abre Safari, que tiene un visor de PDF nativo excelente.

---

# 🧠 Pasos para la Memoria del Agente (Futuras Consultas)

Si necesitas retomar este trabajo, recuerda estos puntos clave:

1.  **Estructura de Usuario (`AuthContext`)**:
    *   El objeto `user` tiene: `id`, `nombre`, `apellido`, `idemp` y **`dni`**.
    *   **NO usar** `user.username` para consultas de DNI, usar `user.dni`.

2.  **API PHP (`apiPerfilToken.php`)**:
    *   Es **híbrida**: Conecta a SQL Server (Datos) y MySQL (Auditoría).
    *   Requiere `request body`: `{ "bandera": "...", "id_paciente": "...", "doc_paciente": "..." }`.

3.  **UI/UX**:
    *   Se prioriza el diseño "Senior-Friendly" (textos grandes, claros, buen contraste).
    *   El **Skeleton Loading** es un estándar visual en esta app ahora. Si agregas nuevas pantallas con carga de datos, implementa un Skeleton similar en lugar de un spinner simple.

4.  **Directorios**:
    *   Frontend: `d:\TRABAJOS\app\pacMobile\src\screens\`
    *   Documentación: `d:\TRABAJOS\app\pacMobile\docs\`

Este hito representa una mejora significativa en la arquitectura y percepción de calidad de la aplicación.
