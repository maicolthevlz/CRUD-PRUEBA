using System;

namespace EmpleadosApi.Dtos
{
    public class EmpleadoDto
    {
        public int Id { get; set; }

        public string Nombre { get; set; }

        public string Correo { get; set; }

        public string Cargo { get; set; }

        public DateTime FechaIngreso { get; set; }
    }
}