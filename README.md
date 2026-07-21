# CRUD de Empleados

## Descripción

Aplicación web para la gestión de empleados que permite crear, consultar, actualizar y eliminar registros. El frontend Angular se comunica con una API REST desarrollada en ASP.NET Framework mediante HTTP. La API utiliza Entity Framework 6 para persistir los datos en SQL Server LocalDB.

## Tecnologías utilizadas

- **Frontend:** Angular 21, TypeScript 5.9, RxJS 7.8, ReactiveFormsModule, HttpClient
- **Backend:** ASP.NET Framework 4.8, Web API 2, Entity Framework 6.5.2
- **Base de datos:** SQL Server LocalDB (MSSQLLocalDB)
- **Formato de datos:** JSON con camelCase
- **Script de verificación:** PowerShell 5.1+

## Estructura del repositorio

```
Backend/
  Backend.sln                       Solución de Visual Studio
  WebApplication1/                  Proyecto EmpleadosApi
    Controllers/                    Controladores de la API
    Dtos/                           Objetos de transferencia de datos
    Models/                         Entidad Empleado
    Data/                           DbContext de Entity Framework
    Migrations/                     Migraciones de Entity Framework
Frontend/                           Aplicación Angular standalone
  proxy.conf.json                   Proxy hacia el backend
  src/app/
    features/empleados/             Componente de gestión de empleados
    models/                         Modelos TypeScript (Empleado, GuardarEmpleado)
    services/                       Servicio HTTP EmpleadosService
database/
  EmpleadosDB.sql                   Script SQL para crear base de datos y tabla
  README.md                         Instrucciones detalladas de instalación de BD
scripts/
  verify-api.ps1                    Smoke test para verificar los endpoints de la API
docs/
  ACCEPTANCE-CHECKLIST.md           Matriz de aceptación del proyecto
```

## Funcionalidades

- **Listar empleados** — Muestra todos los empleados registrados en una tabla ordenada por nombre.
- **Consultar empleado por ID** — Obtiene un empleado específico mediante su identificador.
- **Crear empleado** — Formulario con validación que envía los datos a la API.
- **Editar empleado** — Precarga el formulario con los datos existentes y actualiza el registro.
- **Eliminar empleado** — Muestra una confirmación antes de eliminar.
- **Validación de formularios** — Validaciones en el frontend (requerido, formato email, longitud máxima) y en el backend con Data Annotations.
- **Confirmación antes de eliminar** — Diálogo nativo `window.confirm` preguntando si se desea eliminar al empleado.
- **Manejo de errores** — Mensajes descriptivos según el código HTTP (0, 400, 404, 405, 500) tanto en carga como en guardado y eliminación. Incluye botón de reintento cuando falla la carga del listado.

## Modelo de empleado

| Campo | Tipo | Restricciones |
|---|---|---|
| Id | `int` (autoincremental) | Clave primaria |
| Nombre | `string` (100) | Requerido, sin solo espacios |
| Correo | `string` (150) | Requerido, formato email |
| Cargo | `string` (100) | Requerido, sin solo espacios |
| FechaIngreso | `DateTime` | Requerida |

## Endpoints de la API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/empleados` | Obtiene todos los empleados ordenados por nombre |
| GET | `/api/empleados/{id}` | Obtiene un empleado por su ID |
| POST | `/api/empleados` | Crea un nuevo empleado |
| PUT | `/api/empleados/{id}` | Actualiza un empleado existente |
| DELETE | `/api/empleados/{id}` | Elimina un empleado |

## Requisitos previos

- Windows con Visual Studio 2022 y .NET Framework 4.8
- SQL Server Express LocalDB (incluido con Visual Studio o instalable por separado)
- Node.js (compatible con npm 11.6+)
- Angular CLI 21 (`npm install -g @angular/cli`)
- PowerShell 5.1 o posterior

## Configuración de la base de datos

La base de datos se llama `EmpleadosDb` y se ejecuta en `(LocalDB)\MSSQLLocalDB`. Existen dos formas de crearla:

### Opción 1: Migraciones de Entity Framework (recomendada)

1. Abrir `Backend/Backend.sln` en Visual Studio.
2. Abrir **Tools > NuGet Package Manager > Package Manager Console**.
3. Seleccionar `EmpleadosApi` como proyecto predeterminado.
4. Ejecutar: `Update-Database`

Las migraciones ya existen en `Backend/WebApplication1/Migrations/`. **No ejecutar `Enable-Migrations`**.

### Opción 2: Script SQL

Ejecutar el script `database/EmpleadosDB.sql` en SQL Server Management Studio o mediante `sqlcmd`:

```powershell
sqlcmd -S "(LocalDB)\MSSQLLocalDB" -E -i .\database\EmpleadosDB.sql
```

El script crea la base de datos `EmpleadosDb` y la tabla `dbo.Empleados` si no existen. Es idempotente y no agrega datos de prueba.

### Cadena de conexión

Se configura en el archivo `Backend/WebApplication1/Web.config`, sección `<connectionStrings>`:

```xml
<add name="EmpleadosConnection"
     connectionString="Data Source=(LocalDB)\MSSQLLocalDB;Initial Catalog=EmpleadosDb;Integrated Security=True;MultipleActiveResultSets=True"
     providerName="System.Data.SqlClient" />
```

## Ejecución del backend

1. Abrir `Backend/Backend.sln` en Visual Studio 2022.
2. Restaurar los paquetes NuGet: botón derecho sobre la solución → **Restore NuGet Packages** (no actualizar versiones).
3. Verificar la cadena de conexión en `Backend/WebApplication1/Web.config` (apunta a `(LocalDB)\MSSQLLocalDB`, base `EmpleadosDb`).
4. Asegurarse de que la base de datos esté creada (ver sección anterior).
5. Seleccionar el proyecto `EmpleadosApi` y presionar **F5** (IIS Express). Visual Studio abrirá el navegador en la URL del backend.
6. La API se inicia en `https://localhost:44364/`. Verificar accediendo a `https://localhost:44364/api/empleados`.

## Ejecución del frontend

```powershell
cd Frontend
npm install
npm start
```

El comando `npm start` ejecuta `ng serve --proxy-config proxy.conf.json`, que inicia el servidor de desarrollo y redirige las peticiones `/api/*` hacia `https://localhost:44364` (el backend).

## Prueba del CRUD

1. Abrir en el navegador la URL local que muestra Angular en la terminal (normalmente `http://localhost:4200`).
2. **Carga del listado:** Al cargar la página se muestran los empleados existentes. Si no hay registros, aparece el mensaje "Todavía no hay empleados registrados."
3. **Creación:** Llenar el formulario y presionar "Crear empleado". El nuevo registro aparece en el listado.
4. **Edición:** Presionar "Editar" en un empleado. El formulario se precarga con los datos. Modificar y presionar "Guardar cambios".
5. **Eliminación:** Presionar "Eliminar". Confirmar en el diálogo. El empleado desaparece del listado.
6. **Persistencia:** Recargar la página; los datos permanecen porque se almacenan en la base de datos.
7. **Validación:** Intentar enviar el formulario vacío o con un correo inválido. Los mensajes de error aparecen debajo de cada campo.

Para una verificación automática de la API, ejecutar con el backend iniciado:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-api.ps1 -ApiBaseUrl https://localhost:44364
```

## Requerimientos no funcionales cumplidos

- **Código organizado y legible:** Separación en modelos, servicios, DTOs, controladores y componentes.
- **Separación clara de responsabilidades:** Frontend con servicio HTTP y componente de presentación; backend con controlador, contexto de datos y DTOs.
- **Uso correcto de HTTP y servicios:** Métodos GET, POST, PUT y DELETE con códigos de estado HTTP adecuados (200, 201, 400, 404).
- **Interfaz simple sin diseño visual avanzado:** Interfaz funcional con CSS básico, diseño responsive y tabla desplazable.

## Criterios de evaluación

- **Funcionamiento correcto del CRUD:** Los cinco endpoints REST están implementados y el frontend los consume sin mocks.
- **Comprensión de Angular y consumo de API:** Uso de servicios con HttpClient, componentes standalone y Reactive Forms con validación.
- **Estructura del proyecto:** Carpetas organizadas por funcionalidad tanto en frontend como en backend.
- **Buenas prácticas básicas:** DTOs para evitar exponer entidades EF, prevención de doble envío, mensajes de éxito/error.
- **Claridad del código:** Nombres descriptivos en español, funciones con responsabilidad única, comentarios mínimos en bloques clave.

## Funcionalidades opcionales implementadas

- **Manejo de errores:** Captura y muestra mensajes según el código HTTP en todas las operaciones del CRUD.
- **Uso de DTOs:** `EmpleadoDto` para lectura y `GuardarEmpleadoDto` para escritura, sin exponer entidades de Entity Framework.
- **Confirmación antes de eliminar:** Diálogo `window.confirm` con el nombre del empleado antes de proceder.

## Autor

Michael Steven Velásquez Montes
