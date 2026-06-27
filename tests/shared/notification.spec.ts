import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Notification } from '../../src/app/shared/components/notification/notification';

describe('Notification', () => {
  let fixture: ComponentFixture<Notification>;
  let component: Notification;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notification],
    }).compileComponents();

    fixture = TestBed.createComponent(Notification);
    component = fixture.componentInstance;
  });

  it('se crea correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('iconClass refleja el tipo de alerta', () => {
    fixture.componentRef.setInput('type', 'error');
    expect(component.iconClass()).toBe('pi pi-times-circle');

    fixture.componentRef.setInput('type', 'warning');
    expect(component.iconClass()).toBe('pi pi-exclamation-triangle');

    fixture.componentRef.setInput('type', 'success');
    expect(component.iconClass()).toBe('pi pi-check-circle');
  });

  it('emite closed cuando se cierra la alerta', () => {
    const spy = vi.fn();
    component.closed.subscribe(spy);

    component.onClose();

    expect(spy).toHaveBeenCalled();
  });

  it('no renderiza contenido cuando el mensaje está vacío', () => {
    fixture.componentRef.setInput('message', '');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.notification')).toBeNull();
  });

  it('renderiza el mensaje y el tipo cuando hay contenido', () => {
    fixture.componentRef.setInput('message', 'Operación exitosa');
    fixture.componentRef.setInput('type', 'success');
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Operación exitosa');
    expect(el.querySelector('.notification--success')).not.toBeNull();
  });
});
