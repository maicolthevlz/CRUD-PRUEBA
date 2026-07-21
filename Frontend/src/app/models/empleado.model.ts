export interface Empleado {
  id: number;
  nombre: string;
  correo: string;
  cargo: string;
  fechaIngreso: string;
}

export interface GuardarEmpleado {
  nombre: string;
  correo: string;
  cargo: string;
  fechaIngreso: string;
}
