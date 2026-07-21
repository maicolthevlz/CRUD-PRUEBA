import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpleadosPage } from './empleados-page';

describe('EmpleadosPage', () => {
  let component: EmpleadosPage;
  let fixture: ComponentFixture<EmpleadosPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpleadosPage],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpleadosPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
