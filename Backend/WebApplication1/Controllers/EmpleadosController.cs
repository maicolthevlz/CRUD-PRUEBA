using System.Data.Entity;
using System.Linq;
using System.Threading.Tasks;
using System.Web.Http;
using EmpleadosApi.Data;
using EmpleadosApi.Dtos;
using EmpleadosApi.Models;

namespace EmpleadosApi.Controllers
{
    [RoutePrefix("api/empleados")]
    public class EmpleadosController : ApiController
    {
        private readonly EmpleadosContext _context;

        public EmpleadosController()
        {
            _context = new EmpleadosContext();
        }

        // GET: api/empleados
        [HttpGet]
        [Route("")]
        public async Task<IHttpActionResult> ObtenerTodos()
        {
            var empleados = await _context.Empleados
                .AsNoTracking()
                .OrderBy(empleado => empleado.Nombre)
                .Select(empleado => new EmpleadoDto
                {
                    Id = empleado.Id,
                    Nombre = empleado.Nombre,
                    Correo = empleado.Correo,
                    Cargo = empleado.Cargo,
                    FechaIngreso = empleado.FechaIngreso
                })
                .ToListAsync();

            return Ok(empleados);
        }

        // GET: api/empleados/5
        [HttpGet]
        [Route("{id:int}", Name = "ObtenerEmpleadoPorId")]
        public async Task<IHttpActionResult> ObtenerPorId(int id)
        {
            var empleado = await _context.Empleados
                .AsNoTracking()
                .Where(item => item.Id == id)
                .Select(item => new EmpleadoDto
                {
                    Id = item.Id,
                    Nombre = item.Nombre,
                    Correo = item.Correo,
                    Cargo = item.Cargo,
                    FechaIngreso = item.FechaIngreso
                })
                .SingleOrDefaultAsync();

            if (empleado == null)
            {
                return NotFound();
            }

            return Ok(empleado);
        }

        // POST: api/empleados
        [HttpPost]
        [Route("")]
        public async Task<IHttpActionResult> Crear(
            [FromBody] GuardarEmpleadoDto dto)
        {
            if (dto == null)
            {
                return BadRequest("Debe enviar la información del empleado.");
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (ContieneTextosVacios(dto))
            {
                return BadRequest("Nombre, correo y cargo no pueden contener solo espacios.");
            }

            var empleado = new Empleado
            {
                Nombre = dto.Nombre.Trim(),
                Correo = dto.Correo.Trim(),
                Cargo = dto.Cargo.Trim(),
                FechaIngreso = dto.FechaIngreso.Value
            };

            _context.Empleados.Add(empleado);
            await _context.SaveChangesAsync();

            var respuesta = ConvertirADto(empleado);

            return CreatedAtRoute(
                "ObtenerEmpleadoPorId",
                new { id = empleado.Id },
                respuesta
            );
        }

        // PUT: api/empleados/5
        [HttpPut]
        [Route("{id:int}")]
        public async Task<IHttpActionResult> Actualizar(
            int id,
            [FromBody] GuardarEmpleadoDto dto)
        {
            if (dto == null)
            {
                return BadRequest("Debe enviar la información del empleado.");
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (ContieneTextosVacios(dto))
            {
                return BadRequest("Nombre, correo y cargo no pueden contener solo espacios.");
            }

            var empleado = await _context.Empleados.FindAsync(id);

            if (empleado == null)
            {
                return NotFound();
            }

            empleado.Nombre = dto.Nombre.Trim();
            empleado.Correo = dto.Correo.Trim();
            empleado.Cargo = dto.Cargo.Trim();
            empleado.FechaIngreso = dto.FechaIngreso.Value;

            await _context.SaveChangesAsync();

            return Ok(ConvertirADto(empleado));
        }

        // DELETE: api/empleados/5
        [HttpDelete]
        [Route("{id:int}")]
        public async Task<IHttpActionResult> Eliminar(int id)
        {
            var empleado = await _context.Empleados.FindAsync(id);

            if (empleado == null)
            {
                return NotFound();
            }

            _context.Empleados.Remove(empleado);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                mensaje = "Empleado eliminado correctamente."
            });
        }

        private static EmpleadoDto ConvertirADto(Empleado empleado)
        {
            return new EmpleadoDto
            {
                Id = empleado.Id,
                Nombre = empleado.Nombre,
                Correo = empleado.Correo,
                Cargo = empleado.Cargo,
                FechaIngreso = empleado.FechaIngreso
            };
        }

        private static bool ContieneTextosVacios(GuardarEmpleadoDto dto)
        {
            return string.IsNullOrWhiteSpace(dto.Nombre)
                || string.IsNullOrWhiteSpace(dto.Correo)
                || string.IsNullOrWhiteSpace(dto.Cargo);
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                _context.Dispose();
            }

            base.Dispose(disposing);
        }
    }
}
