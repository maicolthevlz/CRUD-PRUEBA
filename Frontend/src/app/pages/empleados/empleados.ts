import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Empleado } from '../../models/empleado';
import { EmpleadoFormComponent } from '../../components/empleado-form/empleado-form';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [
    CommonModule,
    EmpleadoFormComponent
  ],
  templateUrl: './empleados.html',
  styleUrl: './empleados.css'
})
export class EmpleadosComponent implements OnInit {

  empleados: Empleado[] = [];
  mostrarFormulario = false;
  empleadoEditar: Empleado | null = null;

  constructor(private readonly empleadoService: EmpleadoService) {}

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  // Método para cargar la lista desde la API
  cargarEmpleados(): void {
    this.empleadoService.obtenerEmpleados().subscribe({
      next: (data) => {
        this.empleados = data;
      },
      error: (err) => {
        console.error('Error al cargar empleados:', err);
      }
    });
  }

  abrirFormulario(): void {
    this.empleadoEditar = null;
    this.mostrarFormulario = true;
  }

  editarEmpleado(empleado: Empleado): void {
    this.empleadoEditar = { ...empleado };
    this.mostrarFormulario = true;
  }

  guardarEmpleado(empleado: Empleado): void {
    if (this.empleadoEditar) {
      // Editar
      this.empleadoService.actualizarEmpleado(empleado).subscribe({
        next: () => {
          this.cargarEmpleados(); // Recargamos la lista
          this.mostrarFormulario = false;
          this.empleadoEditar = null;
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      // Crear
      this.empleadoService.agregarEmpleado(empleado).subscribe({
        next: () => {
          this.cargarEmpleados(); // Recargamos la lista
          this.mostrarFormulario = false;
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }

  eliminarEmpleado(id: number): void {
    const confirmar = confirm('¿Está seguro de eliminar este empleado?');
    if (!confirmar) return;

    this.empleadoService.eliminarEmpleado(id).subscribe({
      next: () => {
        this.cargarEmpleados(); // Recargamos la lista tras eliminar
      },
      error: (err) => console.error('Error al eliminar:', err)
    });
  }
}
