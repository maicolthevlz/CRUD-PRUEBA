import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { finalize, Observable } from 'rxjs';

import {
  Empleado,
  GuardarEmpleado
} from '../../../models/empleado.model';

import { EmpleadosService } from '../../../services/empleados.service';

@Component({
  selector: 'app-empleados-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './empleados-page.html',
  styleUrl: './empleados-page.css'
})
export class EmpleadosPage implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly empleadosService = inject(EmpleadosService);

  empleados: Empleado[] = [];

  editandoId: number | null = null;
  eliminandoId: number | null = null;

  cargando = false;
  cargaFallida = false;
  guardando = false;

  mensajeExito = '';
  mensajeError = '';

  readonly formulario = this.formBuilder.nonNullable.group({
    nombre: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(100)
      ]
    ],
    correo: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.email,
        Validators.maxLength(150)
      ]
    ],
    cargo: [
      '',
      [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(100)
      ]
    ],
    fechaIngreso: [
      '',
      Validators.required
    ]
  });

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados(): void {
  this.cargando = true;
  this.cargaFallida = false;
  this.mensajeError = '';

  this.empleadosService.obtenerTodos()
    .pipe(
      finalize(() => {
        this.cargando = false;
      })
    )
    .subscribe({
      next: (empleados: Empleado[]) => {
        console.log('Empleados cargados:', empleados);

        this.empleados = Array.isArray(empleados)
          ? empleados
          : [];

        this.cargaFallida = false;
      },

      error: (error: HttpErrorResponse) => {
        console.error(
          'Error al cargar empleados:',
          error
        );

        this.empleados = [];
        this.cargaFallida = true;
        this.mensajeError = this.obtenerMensajeError(
          error,
          'cargar los empleados'
        );
      }
    });
}
  guardar(): void {
    this.mensajeExito = '';
    this.mensajeError = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    if (this.guardando) {
      return;
    }

    const valorFormulario = this.formulario.getRawValue();

    const datos: GuardarEmpleado = {
      nombre: valorFormulario.nombre.trim(),
      correo: valorFormulario.correo.trim(),
      cargo: valorFormulario.cargo.trim(),
      fechaIngreso: valorFormulario.fechaIngreso
    };

    this.guardando = true;

    /*
     * Se utiliza Observable<unknown> porque crear puede devolver
     * un empleado y actualizar puede responder sin contenido.
     */
    let solicitud: Observable<unknown>;

    if (this.editandoId === null) {
      solicitud = this.empleadosService.crear(datos);
    } else {
      solicitud = this.empleadosService.actualizar(
        this.editandoId,
        datos
      );
    }

    const estabaEditando = this.editandoId !== null;

    solicitud
      .pipe(
        finalize(() => {
          this.guardando = false;
        })
      )
      .subscribe({
        next: () => {
          this.mensajeExito = estabaEditando
            ? 'Empleado actualizado correctamente.'
            : 'Empleado creado correctamente.';

          this.cancelarEdicion(false);
          this.cargarEmpleados();
        },

        error: (error: HttpErrorResponse) => {
          console.error(
            'Error completo al guardar empleado:',
            error
          );

          this.mensajeError = this.obtenerMensajeError(
            error,
            'guardar el empleado'
          );
        }
      });
  }

  editar(empleado: Empleado): void {
    this.editandoId = empleado.id;
    this.mensajeExito = '';
    this.mensajeError = '';

    this.formulario.setValue({
      nombre: empleado.nombre ?? '',
      correo: empleado.correo ?? '',
      cargo: empleado.cargo ?? '',
      fechaIngreso: this.formatearFechaParaInput(
        empleado.fechaIngreso
      )
    });

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  cancelarEdicion(limpiarMensajes = true): void {
    this.editandoId = null;
    this.formulario.reset({
      nombre: '',
      correo: '',
      cargo: '',
      fechaIngreso: ''
    });

    if (limpiarMensajes) {
      this.mensajeError = '';
    }
  }

  eliminar(empleado: Empleado): void {
    if (this.eliminandoId !== null) {
      return;
    }

    const confirmado = window.confirm(
      `¿Deseas eliminar a ${empleado.nombre}?`
    );

    if (!confirmado) {
      return;
    }

    this.mensajeExito = '';
    this.mensajeError = '';
    this.eliminandoId = empleado.id;

    this.empleadosService.eliminar(empleado.id)
      .pipe(
        finalize(() => {
          this.eliminandoId = null;
        })
      )
      .subscribe({
        next: () => {
          this.mensajeExito =
            'Empleado eliminado correctamente.';

          if (this.editandoId === empleado.id) {
            this.cancelarEdicion(false);
          }

          this.cargarEmpleados();
        },

        error: (error: HttpErrorResponse) => {
          console.error(
            'Error completo al eliminar empleado:',
            error
          );

          this.mensajeError = this.obtenerMensajeError(
            error,
            'eliminar el empleado'
          );
        }
      });
  }

  limpiarMensajes(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
  }

  private formatearFechaParaInput(
    fechaIngreso: string | null | undefined
  ): string {
    if (!fechaIngreso) {
      return '';
    }

    /*
     * Convierte:
     * 2026-07-17T00:00:00
     *
     * En:
     * 2026-07-17
     */
    return fechaIngreso.substring(0, 10);
  }

  private obtenerMensajeError(
    error: HttpErrorResponse,
    accion: string
  ): string {
    if (error.status === 0) {
      return `No fue posible ${accion}: no se pudo conectar con la API. Revisa que el backend y el proxy estén ejecutándose.`;
    }

    if (error.status === 400) {
      return 'Los datos enviados no son válidos. Revisa la información del formulario.';
    }

    if (error.status === 404) {
      return 'El empleado ya no existe. Actualiza el listado.';
    }

    if (error.status === 405) {
      return `No fue posible ${accion}: el método HTTP no está permitido por la API.`;
    }

    if (error.status === 500) {
      return `No fue posible ${accion}: ocurrió un error interno en el servidor.`;
    }

    return `No fue posible ${accion}. Error HTTP ${error.status}.`;
  }
}
