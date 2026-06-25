import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { ApiService } from '../../src/app/shared/services';
import { environment } from '../../src/environments/environment';

interface Sample {
  id: number;
  name: string;
}

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;
  const base = environment.apiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ApiService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Verifica que no queden peticiones pendientes (equivalente a Mock.VerifyAll).
    httpMock.verify();
  });

  it('getAll hace GET a la colección', () => {
    const expected: Sample[] = [{ id: 1, name: 'a' }];

    service.getAll<Sample>('items').subscribe((res) => {
      expect(res).toEqual(expected);
    });

    const req = httpMock.expectOne(`${base}/items`);
    expect(req.request.method).toBe('GET');
    req.flush(expected);
  });

  it('getAll serializa los query params', () => {
    service.getAll<Sample>('items', { page: 2, active: true }).subscribe();

    const req = httpMock.expectOne((r) => r.url === `${base}/items`);
    expect(req.request.params.get('page')).toBe('2');
    expect(req.request.params.get('active')).toBe('true');
    req.flush([]);
  });

  it('getById hace GET al recurso por id', () => {
    service.getById<Sample>('items', 7).subscribe();

    const req = httpMock.expectOne(`${base}/items/7`);
    expect(req.request.method).toBe('GET');
    req.flush({ id: 7, name: 'x' });
  });

  it('create hace POST con el body', () => {
    const body = { name: 'nuevo' };
    service.create<Sample>('items', body).subscribe();

    const req = httpMock.expectOne(`${base}/items`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);
    req.flush({ id: 99, name: 'nuevo' });
  });

  it('update hace PUT al recurso por id', () => {
    service.update<Sample>('items', 3, { name: 'edit' }).subscribe();

    const req = httpMock.expectOne(`${base}/items/3`);
    expect(req.request.method).toBe('PUT');
    req.flush({ id: 3, name: 'edit' });
  });

  it('patch hace PATCH al recurso por id', () => {
    service.patch<Sample>('items', 3, { name: 'p' }).subscribe();

    const req = httpMock.expectOne(`${base}/items/3`);
    expect(req.request.method).toBe('PATCH');
    req.flush({ id: 3, name: 'p' });
  });

  it('delete hace DELETE al recurso por id', () => {
    service.delete('items', 5).subscribe();

    const req = httpMock.expectOne(`${base}/items/5`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
