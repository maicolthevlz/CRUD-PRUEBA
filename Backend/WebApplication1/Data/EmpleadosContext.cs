using System.Data.Entity;
using EmpleadosApi.Models;

namespace EmpleadosApi.Data
{
    public class EmpleadosContext : DbContext
    {
        public EmpleadosContext()
            : base("name=EmpleadosConnection")
        {
        }

        public DbSet<Empleado> Empleados { get; set; }
    }
}