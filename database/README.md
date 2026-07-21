# Instalación de EmpleadosDb

Use una sola de estas opciones. Ambas producen `dbo.Empleados` con el esquema del modelo y de la migración existente.

## Opción 1: Entity Framework Migrations

1. Abra `Backend/Backend.sln` en Visual Studio.
2. Restaure los paquetes NuGet sin actualizar versiones.
3. Abra **Tools > NuGet Package Manager > Package Manager Console**.
4. Seleccione `EmpleadosApi` como proyecto predeterminado.
5. Ejecute `Update-Database`.

La carpeta `Backend/WebApplication1/Migrations` y su `Configuration.cs` ya existen. No ejecute nuevamente `Enable-Migrations`. La conexión `EmpleadosConnection` de `Web.config` apunta a `(LocalDB)\MSSQLLocalDB`, catálogo `EmpleadosDb`.

## Opción 2: script SQL

Abra `database/EmpleadosDB.sql` en SQL Server Management Studio o `sqlcmd`, conéctese a `(LocalDB)\MSSQLLocalDB` y ejecútelo. Es idempotente: crea la base y la tabla solo cuando no existen. No agrega datos.

Ejemplo:

```powershell
sqlcmd -S "(LocalDB)\MSSQLLocalDB" -E -i .\database\EmpleadosDB.sql
```

El script es una alternativa de instalación y no sustituye ni elimina las migraciones EF.
