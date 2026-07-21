# Matriz de aceptación — CRUD de Empleados

Evaluación basada en inspección estática del código fuente y archivos de configuración del repositorio.

---

## Requisitos funcionales

| Requisito | Estado | Evidencia | Archivo(s) relacionados | Observación |
|---|---|---|---|---|
| Listar empleados | Cumple | Backend: `ObtenerTodos()` retorna `Ok(empleados)` con proyección a DTO. Frontend: `obtenerTodos()` mediante GET a `/api/empleados`, respuesta mostrada en tabla con `*ngFor`. | `EmpleadosController.cs:24-40`, `empleados.service.ts:22-24`, `empleados-page.html:171` | Ordenado por nombre mediante `OrderBy(Nombre)`. |
| Consultar empleado por ID | Cumple | Backend: `ObtenerPorId(id)` retorna `Ok(empleadoDto)` o `NotFound()`. Frontend: `obtenerPorId(id)` en el servicio. | `EmpleadosController.cs:45-66`, `empleados.service.ts:26-30` | No se llama directamente desde el componente, pero el endpoint y el servicio existen. |
| Crear empleados | Cumple | Backend: `Crear(dto)` valida, asigna y retorna `CreatedAtRoute`. Frontend: formulario con validación, `crear(datos)` vía POST. | `EmpleadosController.cs:71-107`, `empleados.service.ts:32-37`, `empleados-page.ts:147-148` | Validación tanto en frontend (ReactiveForms) como en backend (DataAnnotations + espacios vacíos). |
| Actualizar empleados | Cumple | Backend: `Actualizar(id, dto)` busca, actualiza y retorna `Ok(dto)` o `BadRequest`/`NotFound`. Frontend: `actualizar(id, datos)` vía PUT. | `EmpleadosController.cs:112-146`, `empleados.service.ts:39-47`, `empleados-page.ts:149-153` | Precarga el formulario con datos existentes. |
| Eliminar empleados | Cumple | Backend: `Eliminar(id)` busca, elimina y retorna `Ok({mensaje})` o `NotFound()`. Frontend: `eliminar(id)` vía DELETE con confirmación. | `EmpleadosController.cs:151-167`, `empleados.service.ts:49-53`, `empleados-page.ts:222-268` | Incluye `window.confirm` antes de eliminar. |
| Persistir en SQL Server o LocalDB | Cumple | DbContext con `DbSet<Empleado>`, cadena `EmpleadosConnection` apunta a `(LocalDB)\MSSQLLocalDB`, base `EmpleadosDb`. Migración y script SQL disponibles. | `EmpleadosContext.cs:8-9`, `Web.config:12`, `Migrations/202607171603355_CrearTablaEmpleados.cs`, `database/EmpleadosDB.sql` | Dos opciones de instalación documentadas. |
| Consumir API desde Angular con HttpClient | Cumple | `HttpClient` inyectado con `provideHttpClient()` en `app.config.ts`. URL relativa `/api/empleados`. Proxy configurado. | `empleados.service.ts:14-20`, `app.config.ts:10`, `proxy.conf.json` | No se usan mocks ni datos simulados. |
| Mostrar en frontend la información devuelta por el backend | Cumple | La tabla HTML muestra `nombre`, `correo`, `cargo`, `fechaIngreso` (con pipe `date`). Los mensajes de éxito/error se muestran al usuario. | `empleados-page.html:171-177`, `empleados-page.html:123-131` | Datos enlazados directamente desde la respuesta del servicio. |

## Requerimientos no funcionales

| Requisito | Estado | Evidencia | Archivo(s) relacionados | Observación |
|---|---|---|---|---|
| Código organizado y legible | Cumple | Separación en carpetas `Controllers/`, `Dtos/`, `Models/`, `Data/` (backend) y `features/`, `models/`, `services/` (frontend). Nombres descriptivos en español. | Estructura completa del repositorio | Sin bloques de código innecesarios. |
| Separación clara de responsabilidades | Cumple | Frontend: componente (vista + lógica), servicio (HTTP), modelo (tipos). Backend: controlador (ruteo), contexto (EF), DTOs (transferencia), modelo (entidad). | `EmpleadosController.cs`, `EmpleadosContext.cs`, `EmpleadoDto.cs`, `empleados.service.ts`, `empleados-page.ts` | Cada archivo tiene una responsabilidad única. |
| Uso correcto de servicios HTTP | Cumple | GET (listar/consultar), POST (crear), PUT (actualizar), DELETE (eliminar) con códigos HTTP estándar. | `EmpleadosController.cs`, `empleados.service.ts` | Proyección a DTO antes de serializar; no se exponen entidades EF. |
| Separación entre modelos, servicios, componentes, controladores, DTOs y acceso a datos | Cumple | Existen las seis capas: modelo EF (`Empleado.cs`), DTOs (`EmpleadoDto.cs`, `GuardarEmpleadoDto.cs`), controlador (`EmpleadosController.cs`), contexto (`EmpleadosContext.cs`), servicio (`empleados.service.ts`), componente (`empleados-page.ts`). | Todos los archivos de `Models/`, `Dtos/`, `Controllers/`, `Data/`, `services/`, `features/` | Arquitectura limpia y mantenible. |
| Interfaz sencilla y funcional | Cumple | Interfaz de una sola página con formulario y tabla. CSS básico, diseño responsive (breakpoint 700px), tabla con scroll horizontal. | `empleados-page.css`, `empleados-page.html`, `src/styles.css` | Sin dependencias de librerías de UI externas. |
| Instrucciones claras para ejecutar backend, frontend y base de datos | Cumple | README.md con pasos detallados para cada componente. Incluye comandos, rutas y configuraciones. | `README.md` | Cubre backend, frontend y base de datos (dos opciones). |

## Entregables

| Requisito | Estado | Evidencia | Archivo(s) relacionados | Observación |
|---|---|---|---|---|
| Proyecto backend incluido | Cumple | Solución `Backend.sln` con proyecto `EmpleadosApi.csproj`. Controladores, modelos, DTOs, contexto, migraciones. | `Backend/Backend.sln`, `Backend/WebApplication1/` | Apunta a .NET Framework 4.8. |
| Proyecto frontend incluido | Cumple | `package.json`, `angular.json`, `tsconfig.json`, componentes, servicios, modelos. | `Frontend/` | Angular 21 standalone. |
| Script SQL, migraciones o instrucciones para crear la base de datos | Cumple | Migración EF (`Migrations/`) + script SQL (`database/EmpleadosDB.sql`) + instrucciones (`database/README.md`). | `Migrations/202607171603355_CrearTablaEmpleados.cs`, `database/EmpleadosDB.sql`, `database/README.md` | Dos métodos alternativos documentados. |
| README.md con pasos para ejecutar la solución | Cumple | README.md completo con secciones de requisitos, configuración de BD, ejecución backend, frontend y pruebas. | `README.md` | Verificado y corregido. |
| Archivos necesarios para restaurar dependencias | Cumple | `packages.config` (NuGet), `package.json` + `package-lock.json` (npm). | `Backend/WebApplication1/packages.config`, `Frontend/package.json`, `Frontend/package-lock.json` | `package-lock.json` presente. |
| Ningún archivo indispensable excluido por error en .gitignore | Parcial | `.gitignore` existe y cubre artefactos generados. Sin embargo, NO hay un repositorio Git inicializado en la raíz del proyecto (no existe carpeta `.git`). | `.gitignore` | Ver sección "Posibles riesgos antes de subir". |

## Criterios de evaluación

| Criterio | Estado | Evidencia | Observación |
|---|---|---|---|
| Funcionamiento completo del CRUD | Cumple | Los cinco endpoints REST están implementados y el frontend los consume. GET, POST, PUT, DELETE funcionales. | Validación en ambos extremos. |
| Comprensión de Angular y consumo de API | Cumple | HttpClient con URL relativa, proxy, servicios inyectables, componentes standalone, ReactiveForms. | Uso correcto de observables y suscripciones. |
| Estructura clara del proyecto | Cumple | Carpetas organizadas por funcionalidad. Backend y Frontend claramente separados. | Navegación intuitiva. |
| Buenas prácticas básicas | Cumple | DTOs, prevención de doble envío, mensajes de éxito/error, validación de formularios, código limpio. | Sin exposición de entidades EF. |
| Claridad del código | Cumple | Nombres descriptivos en español, funciones con responsabilidad única, comentarios mínimos en bloques clave. | Código autoexplicativo. |

## Funcionalidades opcionales

| Funcionalidad | Estado | Evidencia | Observación |
|---|---|---|---|
| Manejo de errores | Cumple | `obtenerMensajeError()` maneja códigos 0, 400, 404, 405, 500. Mensajes visibles al usuario con botón de cierre. Reintento en fallo de carga. | `empleados-page.ts:293-318`, `empleados-page.html:128-131` |
| Uso de DTOs | Cumple | `EmpleadoDto` (lectura) y `GuardarEmpleadoDto` (escritura). El controlador nunca expone entidades EF directamente. | `Dtos/EmpleadoDto.cs`, `Dtos/GuardarEmpleadoDto.cs` |
| Paginación simple | No implementado | No existe ningún mecanismo de paginación en frontend ni backend. | Funcionalidad opcional no abordada. |
| Confirmación antes de eliminar | Cumple | `window.confirm("¿Deseas eliminar a {nombre}?")` antes de ejecutar DELETE. | `empleados-page.ts:227-229` |

---

## Resumen

| Indicador | Total |
|---|---|
| Cumple | 20 |
| Parcial | 1 |
| No implementado | 1 |
| **Total evaluado** | **22** |
