import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '../../../shared/services';
import { QueryParams } from '../../../shared/models';
import { Reservation } from '../models';

/**
 * Servicio de la feature Reservas.
 *
 * Encapsula el recurso `api/Reservation` delegando el transporte HTTP en el
 * `ApiService` transversal. Expone las acciones de negocio (confirmar pago y
 * cancelar reserva) que consumen las pages.
 */
@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly api = inject(ApiService);
  private readonly resource = 'api/Reservation';

  list(eventId?: number, status?: string): Observable<Reservation[]> {
    const params: QueryParams = {};
    if (eventId !== undefined) {
      params['eventId'] = eventId;
    }
    if (status) {
      params['status'] = status;
    }
    const hasParams = Object.keys(params).length > 0;
    return this.api.getAll<Reservation>(this.resource, hasParams ? params : undefined);
  }

  getById(id: number): Observable<Reservation> {
    return this.api.getById<Reservation>(this.resource, id);
  }

  /** Confirma el pago de la reserva (`POST /api/Reservation/:id/confirm`). */
  confirmPayment(id: number): Observable<Reservation> {
    return this.api.create<Reservation>(`${this.resource}/${id}/confirm`, {});
  }

  /** Cancela la reserva (`POST /api/Reservation/:id/cancel`). */
  cancel(id: number): Observable<Reservation> {
    return this.api.create<Reservation>(`${this.resource}/${id}/cancel`, {});
  }
}
