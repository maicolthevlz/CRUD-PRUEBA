# Changelog

## [2.0.0] - 2026-07-21

### Reestructuración y estabilización del CRUD de empleados

#### Añadido

- Nueva estructura organizada del repositorio con carpetas `Backend/`, `Frontend/`, `database/`, `scripts/` y `docs/`.
- DTOs separados para lectura (`EmpleadoDto`) y escritura (`GuardarEmpleadoDto`) en `Backend/WebApplication1/Dtos/`.
- Script SQL de creación de base de datos en `database/EmpleadosDB.sql` con instrucciones en `database/README.md`.
- Migraciones de Entity Framework en `Backend/WebApplication1/Migrations/` con la migración `CrearTablaEmpleados`.
- Script PowerShell de verificación de endpoints en `scripts/verify-api.ps1`.
- Checklist de criterios de aceptación en `docs/ACCEPTANCE-CHECKLIST.md`.
- README completo con instrucciones de ejecución, configuración de base de datos y descripción del proyecto.
- Manejo de errores en Angular con mensajes descriptivos según código HTTP (0, 400, 404, 405, 500) mediante el método `obtenerMensajeError()`.
- Confirmación antes de eliminar mediante `window.confirm` en el método `eliminar()`.
- Validaciones de formulario con ReactiveForms (requerido, email, longitud máxima) y validación en backend con DataAnnotations y verificación de espacios vacíos.
- Nuevo `EmpleadosContext` con nombre de conexión `EmpleadosConnection` y cadena hacia `(LocalDB)\MSSQLLocalDB` con base `EmpleadosDb`.
- Archivo `.gitignore` completo en la raíz del repositorio.

#### Corregido

- Carga inicial del listado de empleados al iniciar el componente mediante `ngOnInit`.
- Actualización del listado después de crear, editar o eliminar un empleado, llamando a `cargarEmpleados()` tras cada operación.
- Configuración del proxy entre Angular y la API en `proxy.conf.json` con target `https://localhost:44364`.
- Respuesta HTML recibida en lugar de JSON, corregida mediante la configuración del proxy y eliminación del formateador XML en `WebApiConfig.cs`.
- Estado de carga que podía impedir nuevas solicitudes, corregido con banderas `cargando`, `guardando` y `eliminandoId` y botones deshabilitados durante peticiones activas.
- Exportación y uso del modelo `GuardarEmpleado` separado de `Empleado`.
- Conversión segura de `fechaIngreso` para el formulario mediante el método `formatearFechaParaInput()`.
- Manejo de errores HTTP con mensajes específicos para cada código de estado y botón de reintento en fallo de carga.

#### Cambiado

- Reorganización completa de las carpetas del repositorio: la antigua estructura con espacios (`Backend (ASP.NET Framework 4.8 Web API)`, `Frontend (Angular)/CRUD-Proyect`) fue reemplazada por carpetas sin espacios (`Backend/`, `Frontend/`).
- Separación clara entre modelos, servicios, componentes, DTOs, controlador y contexto de datos. El frontend pasó de múltiples componentes (navbar, empleado-form, empleado-list, empleados) a un único componente `empleados-page` con toda la lógica CRUD.
- Nuevo controlador `EmpleadosController` con route prefix `api/empleados` y cinco endpoints REST.
- Nueva configuración del proxy `/api` hacia `https://localhost:44364`.
- Nuevas instrucciones de creación de base de datos con dos opciones (migraciones EF y script SQL).
- Actualización del `.gitignore` para la estructura actual, excluyendo `node_modules/`, `dist/`, `bin/`, `obj/`, `packages/`, `.vs/` y otros artefactos generados.

#### Limitaciones conocidas

- No se implementó paginación porque era una funcionalidad opcional.
- El puerto del frontend puede cambiar si el puerto predeterminado está ocupado.
- La ejecución real requiere que el backend, LocalDB y Angular estén iniciados simultáneamente.
- El endpoint de consulta por ID (`GET /api/empleados/{id}`) existe en la API y el servicio Angular, pero no tiene una interfaz directa en el componente.
