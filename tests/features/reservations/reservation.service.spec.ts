import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ApiService } from '../../../src/app/shared/services';
import { ReservationService } from '../../../src/app/features/reservations/services';
import { Reservation } from '../../../src/app/features/reservations/models';

function createApiMock() {
  return {
    getAll: vi.fn(),
    getById: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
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

describe('ReservationService', () => {
  let service: ReservationService;
  let apiMock: ReturnType<typeof createApiMock>;

  beforeEach(() => {
    apiMock = createApiMock();
    TestBed.configureTestingModule({
      providers: [ReservationService, { provide: ApiService, useValue: apiMock }],
    });
    service = TestBed.inject(ReservationService);
  });

  it('list sin eventId no pasa parámetros', () => {
    apiMock.getAll.mockReturnValue(of([reservation]));

    service.list().subscribe((res) => expect(res).toEqual([reservation]));

    expect(apiMock.getAll).toHaveBeenCalledWith('api/Reservation', undefined);
  });

  it('list con eventId filtra por evento', () => {
    apiMock.getAll.mockReturnValue(of([reservation]));

    service.list(10).subscribe();

    expect(apiMock.getAll).toHaveBeenCalledWith('api/Reservation', { eventId: 10 });
  });

  it('list con estado filtra por status', () => {
    apiMock.getAll.mockReturnValue(of([reservation]));

    service.list(undefined, 'ef26cad8').subscribe();

    expect(apiMock.getAll).toHaveBeenCalledWith('api/Reservation', { status: 'ef26cad8' });
  });

  it('confirmPayment hace POST a /api/Reservation/:id/confirm', () => {
    apiMock.create.mockReturnValue(of({ ...reservation, status: 'CONFIRMED' }));

    service.confirmPayment(1).subscribe((res) => expect(res.status).toBe('CONFIRMED'));

    expect(apiMock.create).toHaveBeenCalledWith('api/Reservation/1/confirm', {});
  });

  it('cancel hace POST a /api/Reservation/:id/cancel', () => {
    apiMock.create.mockReturnValue(of({ ...reservation, status: 'CANCELLED' }));

    service.cancel(1).subscribe((res) => expect(res.status).toBe('CANCELLED'));

    expect(apiMock.create).toHaveBeenCalledWith('api/Reservation/1/cancel', {});
  });
});
