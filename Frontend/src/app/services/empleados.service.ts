import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Empleado,
  GuardarEmpleado
} from '../models/empleado.model';

@Injectable({
  providedIn: 'root'
})
export class EmpleadosService {
  private readonly http = inject(HttpClient);

  /*
   * Se mantiene la ruta relativa porque tu frontend está usando
   * el proxy de Angular para comunicarse con el backend.
   */
  private readonly apiUrl = '/api/empleados';

  obtenerTodos(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Empleado> {
    return this.http.get<Empleado>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(datos: GuardarEmpleado): Observable<Empleado> {
    return this.http.post<Empleado>(
      this.apiUrl,
      datos
    );
  }

  actualizar(
    id: number,
    datos: GuardarEmpleado
  ): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/${id}`,
      datos
    );
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
