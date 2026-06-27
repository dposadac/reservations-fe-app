import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { MasterService } from '../../src/app/shared/services';
import { MasterData } from '../../src/app/shared/models';
import { environment } from '../../src/environments/environment';

const masterData: MasterData = {
  tipoEventos: [
    { id: 'b53d9c98', name: 'taller' },
    { id: '97a38ef4', name: 'conferencia' },
  ],
  eventosEstados: [{ id: 'cb3851eb', name: 'activo' }],
  reservasestados: [{ id: 'ef26cad8', name: 'pendiente_pago' }],
  venues: [{ id: '53e330f0', name: 'Arena Sur', capacity: 500, city: 'Medellín' }],
};

describe('MasterService', () => {
  let service: MasterService;
  let httpMock: HttpTestingController;
  const url = `${environment.apiUrl}/api/Master`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MasterService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MasterService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('inicia con las opciones vacías', () => {
    expect(service.data()).toBeNull();
    expect(service.eventTypeOptions()).toEqual([]);
    expect(service.venueOptions()).toEqual([]);
  });

  it('load consulta GET /api/Master y almacena los datos en signals', () => {
    service.load().subscribe();

    const req = httpMock.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush(masterData);

    expect(service.data()).toEqual(masterData);
  });

  it('mapea cada catálogo a opciones {label,value}', () => {
    service.load().subscribe();
    httpMock.expectOne(url).flush(masterData);

    expect(service.eventTypeOptions()).toEqual([
      { label: 'taller', value: 'b53d9c98' },
      { label: 'conferencia', value: '97a38ef4' },
    ]);
    expect(service.eventStatusOptions()).toEqual([{ label: 'activo', value: 'cb3851eb' }]);
    expect(service.reservationStatusOptions()).toEqual([
      { label: 'pendiente_pago', value: 'ef26cad8' },
    ]);
    expect(service.venueOptions()).toEqual([{ label: 'Arena Sur', value: '53e330f0' }]);
  });

  it('no repite la petición: load posterior reutiliza el valor almacenado', () => {
    service.load().subscribe();
    httpMock.expectOne(url).flush(masterData);

    service.load().subscribe((data) => expect(data).toEqual(masterData));

    // No debe haber una segunda petición pendiente.
    httpMock.expectNone(url);
  });
});
