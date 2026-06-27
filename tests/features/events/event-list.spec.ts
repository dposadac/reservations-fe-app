import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { EventList } from '../../../src/app/features/events/pages/event-list/event-list';
import { EventService } from '../../../src/app/features/events/services';
import { EventItem, EventType } from '../../../src/app/features/events/models';

function createEventServiceMock() {
  return {
    list: vi.fn(),
    create: vi.fn(),
  };
}

const eventA: EventItem = {
  id: 1,
  title: 'A',
  type: EventType.Concierto,
  venueName: 'AUDITORIO_CENTRAL',
  maximumCapacity: 100,
  startDate: '2026-01-01T00:00:00.000Z',
  endDate: '2026-01-02T00:00:00.000Z',
  ticketPrice: 50,
  status: 'PUBLISHED',
};

describe('EventList', () => {
  let fixture: ComponentFixture<EventList>;
  let component: EventList;
  let serviceMock: ReturnType<typeof createEventServiceMock>;
  let routerMock: { navigate: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    serviceMock = createEventServiceMock();
    serviceMock.list.mockReturnValue(of([eventA]));
    routerMock = { navigate: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [EventList],
      providers: [
        { provide: EventService, useValue: serviceMock },
        { provide: Router, useValue: routerMock },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EventList);
    component = fixture.componentInstance;
  });

  it('carga los eventos en ngOnInit', () => {
    fixture.detectChanges();
    expect(serviceMock.list).toHaveBeenCalled();
    expect(component.events()).toEqual([eventA]);
    expect(component.loading()).toBe(false);
  });

  it('muestra alerta de error cuando falla la carga', () => {
    serviceMock.list.mockReturnValue(throwError(() => new Error('boom')));
    fixture.detectChanges();
    expect(component.alertType()).toBe('error');
    expect(component.alertMessage()).toContain('No se pudieron cargar');
  });

  it('applyFilters construye los filtros desde los signals', () => {
    fixture.detectChanges();
    component.filterType.set('CONCIERTO');
    component.filterTitle.set('rock');

    component.applyFilters();

    expect(serviceMock.list).toHaveBeenLastCalledWith(
      expect.objectContaining({ type: 'CONCIERTO', title: 'rock' }),
    );
  });

  it('clearFilters reinicia los filtros y recarga', () => {
    fixture.detectChanges();
    component.filterTitle.set('rock');

    component.clearFilters();

    expect(component.filterTitle()).toBe('');
    expect(serviceMock.list).toHaveBeenLastCalledWith(undefined);
  });

  it('onCreateEvent agrega el evento y cierra el modal', () => {
    fixture.detectChanges();
    const created: EventItem = { ...eventA, id: 2, title: 'Nuevo' };
    serviceMock.create.mockReturnValue(of(created));
    component.showCreateModal.set(true);

    component.onCreateEvent({ ...eventA });

    expect(component.events()[0]).toEqual(created);
    expect(component.showCreateModal()).toBe(false);
    expect(component.alertType()).toBe('success');
  });

  it('goReservar navega a reservas con el eventId', () => {
    component.goReservar(eventA);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/reservations'], {
      queryParams: { eventId: 1 },
    });
  });

  it('goReporte navega al reporte del evento', () => {
    component.goReporte(eventA);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/events', 1, 'report']);
  });
});
