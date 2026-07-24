import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  // URL exacta de tu API en .NET
  private readonly apiUrl = 'https://localhost:44370/api/empleados';

constructor(private readonly http: HttpClient) { }

  // GET: Obtener todos los empleados
  obtenerEmpleados(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  // POST: Crear un nuevo empleado
  agregarEmpleado(empleado: Empleado): Observable<Empleado> {
    return this.http.post<Empleado>(this.apiUrl, empleado);
  }

  // PUT: Actualizar un empleado existente
  actualizarEmpleado(empleadoActualizado: Empleado): Observable<Empleado> {
    return this.http.put<Empleado>(`${this.apiUrl}/${empleadoActualizado.Id}`, empleadoActualizado);
  }

  // DELETE: Eliminar un empleado por ID
  eliminarEmpleado(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
