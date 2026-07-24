import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './empleado-form.html',
  styleUrl: './empleado-form.css'
})
export class EmpleadoFormComponent implements OnChanges {

  @Input()
  empleadoEditar: Empleado | null = null;

  @Output()
  guardarEmpleado = new EventEmitter<Empleado>();

  empleadoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.empleadoForm = this.fb.group({
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      cargo: ['', Validators.required],
      fechaIngreso: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['empleadoEditar']?.currentValue) {
      this.empleadoForm.patchValue(this.empleadoEditar!);
    }
  }

  guardar(): void {

    if (this.empleadoForm.invalid) {
      this.empleadoForm.markAllAsTouched();
      return;
    }

    this.guardarEmpleado.emit(this.empleadoForm.value);

    this.empleadoForm.reset();

  }

}
