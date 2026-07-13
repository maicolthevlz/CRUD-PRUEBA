using System;
using System.Data.Entity;
using System.Linq;
using System.Threading.Tasks;
using System.Web.Http;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    [RoutePrefix("api/empleados")]
    public class EmpleadosController : ApiController
    {
        private readonly ApplicationDbContext _context = new ApplicationDbContext();

        // GET: api/empleados
        [HttpGet]
        [Route("")]
        public async Task<IHttpActionResult> GetAll()
        {
            var empleados = await _context.Empleados.ToListAsync();
            return Ok(empleados);
        }

        // GET: api/empleados/{id}
        [HttpGet]
        [Route("{id:int}")]
        public async Task<IHttpActionResult> Get(int id)
        {
            var empleado = await _context.Empleados.FindAsync(id);

            if (empleado == null)
                return NotFound();

            return Ok(empleado);
        }

        // POST: api/empleados
        [HttpPost]
        [Route("")]
        public async Task<IHttpActionResult> Create(Empleado empleado)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            // 1. Agregamos el empleado al contexto
            _context.Empleados.Add(empleado);

            // 2. Guardamos en la base de datos (aquí se genera el Id real)
            await _context.SaveChangesAsync();

            // 3. Retornamos el empleado creado con su nuevo Id
            return Ok(empleado);
        }

        // PUT: api/empleados/{id}
        [HttpPut]
        [Route("{id:int}")]
        public async Task<IHttpActionResult> Update(int id, Empleado empleado)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (id != empleado.Id)
                return BadRequest("El ID no coincide");

            _context.Entry(empleado).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (Exception)
            {
                if (!await _context.Empleados.AnyAsync(e => e.Id == id))
                    return NotFound();

                throw;
            }

            return Ok(empleado);
        }

        // DELETE: api/empleados/{id}
        [HttpDelete]
        [Route("{id:int}")]
        public async Task<IHttpActionResult> Delete(int id)
        {
            var empleado = await _context.Empleados.FindAsync(id);

            if (empleado == null)
                return NotFound();

            _context.Empleados.Remove(empleado);
            await _context.SaveChangesAsync();

            return Ok(empleado);
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
                _context.Dispose();

            base.Dispose(disposing);
        }
    }
}