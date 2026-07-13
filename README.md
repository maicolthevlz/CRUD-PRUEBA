# 🚀 Sistema de Gestión de Empleados 

Aplicación web de gestión de empleados que permite realizar operaciones básicas de CRUD (Crear, Leer, Actualizar y Eliminar).

## 🛠️ Tecnologías Utilizadas

**Frontend:**
* Angular 21 (Arquitectura Standalone, sin NgModules)
* Formularios Reactivos (Reactive Forms) para validación de datos
* HTML5 y CSS3 para la interfaz de usuario.

**Backend:**
* ASP.NET Framework 4.8 (Web API 2)
* C#
* Entity Framework (Code-First)
* Habilitación de CORS para comunicación con el cliente

**Base de Datos:**
* SQL Server (LocalDB)

---

## ⚙️ Pasos para ejecutar la solución

### 1. Configuración y Ejecución del Backend (API)
La base de datos utiliza **Entity Framework Code-First**, por lo que **no es necesario ejecutar scripts SQL manualmente**. La base de datos y la tabla `Empleados` se crearán automáticamente al realizar la primera petición a la API.

1. Abre la solución del backend (`.sln`) en **Visual Studio**.
2. Restaura los paquetes NuGet si el IDE no lo hace automáticamente (Ve a *Herramientas > Administrador de paquetes NuGet > Consola* y ejecuta `Update-Package -reinstall` o simplemente compila el proyecto).
3. Asegúrate de que el archivo `Web.config` tiene la cadena de conexión apuntando a LocalDB (viene configurada por defecto):
   ```xml
   <add name="DefaultConnection" connectionString="Data Source=(LocalDb)\MSSQLLocalDB;Initial Catalog=GestionEmpleadosDB;Integrated Security=True" providerName="System.Data.SqlClient" />