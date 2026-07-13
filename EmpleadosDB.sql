CREATE DATABASE EmpleadosDB;
GO

USE EmpleadosDB;
GO

CREATE TABLE Empleados
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nombre NVARCHAR(100) NOT NULL,
    Correo NVARCHAR(100) NOT NULL,
    Cargo NVARCHAR(100) NOT NULL,
    FechaIngreso DATE NOT NULL
);
GO

INSERT INTO Empleados
(Nombre, Correo, Cargo, FechaIngreso)

VALUES
('Juan Pérez','juan@empresa.com','Desarrollador','2024-06-15'),
('María Gómez','maria@empresa.com','Analista','2024-01-10'),
('Carlos Rodríguez','carlos@empresa.com','QA','2023-08-20');
GO

SELECT * FROM Empleados;

SELECT DB_NAME() AS BaseDeDatosActual;

SELECT name
FROM sys.databases;

SELECT @@SERVERNAME;