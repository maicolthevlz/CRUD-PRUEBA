using System.Data.Entity;
using System.Diagnostics;
using WebApplication1.Models;

namespace WebApplication1.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext()
            : base("DefaultConnection")
        {
            Debug.WriteLine("=================================");
            Debug.WriteLine("CADENA:");
            Debug.WriteLine(Database.Connection.ConnectionString);
            Debug.WriteLine("SERVIDOR:");
            Debug.WriteLine(Database.Connection.DataSource);
            Debug.WriteLine("BASE:");
            Debug.WriteLine(Database.Connection.Database);
            Debug.WriteLine("=================================");
        }

        public DbSet<Empleado> Empleados { get; set; }
    }
}