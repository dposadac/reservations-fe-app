import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../shared/services';
import { CreateEvent, EventFilters, EventItem, EventReport, UpdateEvent } from '../models';

/**
 * Servicio de la feature Eventos.
 *
 * Encapsula el recurso `events` delegando el transporte HTTP en el `ApiService`
 * transversal. Las pages/components consumen este servicio (no el `ApiService`
 * directamente) para mantener el dominio aislado.
 */
@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly api = inject(ApiService);
  private readonly resource = 'api/Event';

  list(filters?: EventFilters): Observable<EventItem[]> {
    return this.api.getAll<EventItem>(this.resource, filters);
  }

  getById(id: number): Observable<EventItem> {
    return this.api.getById<EventItem>(this.resource, id);
  }

  create(event: CreateEvent): Observable<EventItem> {
    return this.api.create<EventItem, CreateEvent>(this.resource, event);
  }

  update(id: number, changes: UpdateEvent): Observable<EventItem> {
    return this.api.patch<EventItem, UpdateEvent>(this.resource, id, changes);
  }

  remove(id: number): Observable<void> {
    return this.api.delete<void>(this.resource, id);
  }

  /** Cancela un evento (`POST /api/Event/:id/cancel`). */
  cancel(id: number): Observable<EventItem> {
    return this.api.create<EventItem>(`${this.resource}/${id}/cancel`, {});
  }

  /** Obtiene el reporte de ocupación de un evento (`POST /api/Event/:id/occupancy`). */
  report(id: string): Observable<EventReport> {
    return this.api.getById<EventReport>(this.resource, `${id}/occupancy`);
  }
}
