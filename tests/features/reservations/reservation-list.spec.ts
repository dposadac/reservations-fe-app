import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { ReservationList } from '../../../src/app/features/reservations/pages/reservation-list/reservation-list';
import { ReservationService } from '../../../src/app/features/reservations/services';
import { Reservation } from '../../../src/app/features/reservations/models';

function createServiceMock() {
  return {
    list: vi.fn(),
    confirmPayment: vi.fn(),
    cancel: vi.fn(),
  };
}

const reservation: Reservation = {
  id: 1,
  eventId: 10,
  eventTitle: 'Concierto',
  customerName: 'Ana',
  quantity: 2,
  totalAmount: 100,
  status: 'PENDING',
  createdAt: '2026-01-01T00:00:00.000Z',
};

describe('ReservationList', () => {
  let fixture: ComponentFixture<ReservationList>;
  let component: ReservationList;
  let serviceMock: ReturnType<typeof createServiceMock>;

  beforeEach(async () => {
    serviceMock = createServiceMock();
    serviceMock.list.mockReturnValue(of([reservation]));

    await TestBed.configureTestingModule({
      imports: [ReservationList],
      providers: [
        { provide: ReservationService, useValue: serviceMock },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: { get: () => null } } },
        },
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationList);
    component = fixture.componentInstance;
  });

  it('carga las reservas en ngOnInit', () => {
    fixture.detectChanges();
    expect(serviceMock.list).toHaveBeenCalled();
    expect(component.reservations()).toEqual([reservation]);
  });

  it('promptAction abre el modal de confirmación', () => {
    fixture.detectChanges();
    component.selected.set(reservation);

    component.promptAction('confirm');

    expect(component.showConfirmDialog()).toBe(true);
    expect(component.confirmMessage()).toContain('Confirmar el pago');
  });

  it('executeAction confirma el pago y actualiza el estado', () => {
    fixture.detectChanges();
    serviceMock.confirmPayment.mockReturnValue(of({ ...reservation, status: 'CONFIRMED' }));
    component.selected.set(reservation);
    component.confirmAction.set('confirm');

    component.executeAction();

    expect(serviceMock.confirmPayment).toHaveBeenCalledWith(1);
    expect(component.reservations()[0].status).toBe('CONFIRMED');
    expect(component.showConfirmDialog()).toBe(false);
    expect(component.alertType()).toBe('success');
  });

  it('executeAction cancela la reserva', () => {
    fixture.detectChanges();
    serviceMock.cancel.mockReturnValue(of({ ...reservation, status: 'CANCELLED' }));
    component.selected.set(reservation);
    component.confirmAction.set('cancel');

    component.executeAction();

    expect(serviceMock.cancel).toHaveBeenCalledWith(1);
    expect(component.reservations()[0].status).toBe('CANCELLED');
  });

  it('executeAction muestra alerta de error si falla', () => {
    fixture.detectChanges();
    serviceMock.confirmPayment.mockReturnValue(throwError(() => new Error('boom')));
    component.selected.set(reservation);
    component.confirmAction.set('confirm');

    component.executeAction();

    expect(component.alertType()).toBe('error');
    expect(component.showConfirmDialog()).toBe(false);
  });

  it('executeAction no hace nada sin reserva seleccionada', () => {
    fixture.detectChanges();
    component.selected.set(null);
    component.confirmAction.set('confirm');

    component.executeAction();

    expect(serviceMock.confirmPayment).not.toHaveBeenCalled();
  });
});
