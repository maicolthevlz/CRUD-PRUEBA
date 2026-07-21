USE [master];
GO

IF DB_ID(N'EmpleadosDb') IS NULL
BEGIN
    CREATE DATABASE [EmpleadosDb];
END;
GO

USE [EmpleadosDb];
GO

IF OBJECT_ID(N'[dbo].[Empleados]', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Empleados]
    (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Nombre] NVARCHAR(100) NOT NULL,
        [Correo] NVARCHAR(150) NOT NULL,
        [Cargo] NVARCHAR(100) NOT NULL,
        [FechaIngreso] DATETIME NOT NULL,
        CONSTRAINT [PK_dbo.Empleados] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
END;
GO
