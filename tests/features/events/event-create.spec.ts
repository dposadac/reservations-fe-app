import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { EventCreate } from '../../../src/app/features/events/pages/event-create/event-create';
import { EventService } from '../../../src/app/features/events/services';
import { CreateEvent, EventType } from '../../../src/app/features/events/models';

const payload: CreateEvent = {
  title: 'Concierto',
  type: EventType.Concierto,
  venueName: 'AUDITORIO_CENTRAL',
  maximumCapacity: 100,
  startDate: '2026-01-01T00:00:00.000Z',
  endDate: '2026-01-02T00:00:00.000Z',
  ticketPrice: 50,
  status: 'PUBLISHED',
};

describe('EventCreate', () => {
  let fixture: ComponentFixture<EventCreate>;
  let component: EventCreate;
  let serviceMock: { create: ReturnType<typeof vi.fn> };
  let routerMock: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    serviceMock = { create: vi.fn() };
    routerMock = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [EventCreate],
      providers: [
        { provide: EventService, useValue: serviceMock },
        { provide: Router, useValue: routerMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EventCreate);
    component = fixture.componentInstance;
  });

  it('crea el evento y redirige al listado', () => {
    serviceMock.create.mockReturnValue(of({ ...payload, id: 1 }));

    component.onCreate(payload);

    expect(serviceMock.create).toHaveBeenCalledWith(payload);
    expect(component.alertType()).toBe('success');
    expect(routerMock.navigate).toHaveBeenCalledWith(['/events']);
  });

  it('muestra alerta de error cuando falla la creación', () => {
    serviceMock.create.mockReturnValue(throwError(() => new Error('boom')));

    component.onCreate(payload);

    expect(component.alertType()).toBe('error');
    expect(component.alertMessage()).toContain('No se pudo crear');
    expect(routerMock.navigate).not.toHaveBeenCalled();
  });
});
