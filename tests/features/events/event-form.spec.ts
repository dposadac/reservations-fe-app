import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { EventForm } from '../../../src/app/features/events/components';
import { CreateEvent, EventType } from '../../../src/app/features/events/models';

describe('EventForm', () => {
  let fixture: ComponentFixture<EventForm>;
  let component: EventForm;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventForm],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(EventForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  function fillValidForm(): void {
    component.title.set('Concierto');
    component.venue.set('AUDITORIO_CENTRAL');
    component.type.set(EventType.Concierto);
    component.maxCapacity.set(100);
    component.startDate.set(new Date('2026-01-01T10:00:00.000Z'));
    component.endDate.set(new Date('2026-01-01T14:00:00.000Z'));
    component.ticketPrice.set(50);
    component.status.set('PUBLISHED');
  }

  it('se crea correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('isInvalid es true cuando faltan campos requeridos', () => {
    expect(component.isInvalid()).toBe(true);
    component.title.set('Solo título');
    expect(component.isInvalid()).toBe(true);
  });

  it('isInvalid es false cuando el formulario está completo', () => {
    fillValidForm();
    expect(component.isInvalid()).toBe(false);
  });

  it('no emite cuando el formulario es inválido', () => {
    const spy = vi.fn();
    component.submitEvent.subscribe(spy);

    component.onSubmit();

    expect(spy).not.toHaveBeenCalled();
  });

  it('emite el payload con fechas en ISO al enviar', () => {
    let emitted: CreateEvent | undefined;
    component.submitEvent.subscribe((p) => (emitted = p));

    fillValidForm();
    component.onSubmit();

    expect(emitted).toEqual({
      title: 'Concierto',
      venueName: 'AUDITORIO_CENTRAL',
      type: EventType.Concierto,
      maximumCapacity: 100,
      startDate: '2026-01-01T10:00:00.000Z',
      endDate: '2026-01-01T14:00:00.000Z',
      ticketPrice: 50,
      status: 'PUBLISHED',
    });
  });

  it('reset limpia todos los campos', () => {
    fillValidForm();
    component.reset();

    expect(component.title()).toBe('');
    expect(component.venue()).toBeNull();
    expect(component.maxCapacity()).toBeNull();
    expect(component.isInvalid()).toBe(true);
  });
});
