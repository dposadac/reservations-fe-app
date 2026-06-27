import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ApiService } from '../../../src/app/shared/services';
import { EventService } from '../../../src/app/features/events/services';
import { EventItem, EventType } from '../../../src/app/features/events/models';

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

const event: EventItem = {
  id: 1,
  title: 'Concierto',
  type: EventType.Concierto,
  venueName: 'AUDITORIO_CENTRAL',
  maximumCapacity: 100,
  startDate: '2026-01-01T00:00:00.000Z',
  endDate: '2026-01-02T00:00:00.000Z',
  ticketPrice: 50,
  status: 'PUBLISHED',
};

describe('EventService', () => {
  let service: EventService;
  let apiMock: ReturnType<typeof createApiMock>;

  beforeEach(() => {
    apiMock = createApiMock();
    TestBed.configureTestingModule({
      providers: [EventService, { provide: ApiService, useValue: apiMock }],
    });
    service = TestBed.inject(EventService);
  });

  it('list delega en getAll con el recurso "api/Event"', () => {
    apiMock.getAll.mockReturnValue(of([event]));

    service.list().subscribe((res) => expect(res).toEqual([event]));

    expect(apiMock.getAll).toHaveBeenCalledWith('api/Event', undefined);
  });

  it('list reenvía los filtros a getAll', () => {
    apiMock.getAll.mockReturnValue(of([event]));
    const filters = { status: 'PUBLISHED' };

    service.list(filters).subscribe();

    expect(apiMock.getAll).toHaveBeenCalledWith('api/Event', filters);
  });

  it('getById delega en getById del ApiService', () => {
    apiMock.getById.mockReturnValue(of(event));

    service.getById(1).subscribe();

    expect(apiMock.getById).toHaveBeenCalledWith('api/Event', 1);
  });

  it('create delega en create con el payload', () => {
    const { id: _id, ...payload } = event;
    apiMock.create.mockReturnValue(of(event));

    service.create(payload).subscribe();

    expect(apiMock.create).toHaveBeenCalledWith('api/Event', payload);
  });

  it('update delega en patch (actualización parcial)', () => {
    apiMock.patch.mockReturnValue(of({ ...event, status: 'CANCELLED' }));

    service.update(1, { status: 'CANCELLED' }).subscribe();

    expect(apiMock.patch).toHaveBeenCalledWith('api/Event', 1, { status: 'CANCELLED' });
  });

  it('remove delega en delete del ApiService', () => {
    apiMock.delete.mockReturnValue(of(undefined));

    service.remove(1).subscribe();

    expect(apiMock.delete).toHaveBeenCalledWith('api/Event', 1);
  });

  it('cancel hace POST a /api/Event/:id/cancel', () => {
    apiMock.create.mockReturnValue(of({ ...event, status: 'CANCELLED' }));

    service.cancel(1).subscribe();

    expect(apiMock.create).toHaveBeenCalledWith('api/Event/1/cancel', {});
  });

  it('report hace POST a /api/Event/:id/occupancy', () => {
    apiMock.create.mockReturnValue(of({ eventId: 1 }));

    service.report(1).subscribe();

    expect(apiMock.create).toHaveBeenCalledWith('api/Event/1/occupancy', { id: 1 });
  });
});
