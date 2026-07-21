import { Component } from '@angular/core';
import { EmpleadosPage } from './features/empleados/empleados-page/empleados-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmpleadosPage],
  template: '<app-empleados-page />'
})
export class App {
}
