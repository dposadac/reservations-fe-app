import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, of, shareReplay, tap } from 'rxjs';

import { ApiService } from './api.service';
import { MasterData, MasterItem, SelectOption, Venue } from '../models';

/** Mapea un ítem maestro a opción de dropdown (`name` visible, `id` enviado). */
const toOption = (item: MasterItem): SelectOption => ({
  label: item.name,
  value: item.id,
});

/**
 * Servicio transversal de datos maestros (combos).
 *
 * Consume una sola vez `GET /api/Master` al iniciar la app (ver
 * `provideAppInitializer` en `app.config.ts`) y almacena el resultado en
 * signals. Las features consumen los `*Options` (computed) para alimentar sus
 * dropdowns sin repetir la petición ni acoplarse al transporte HTTP.
 */
@Injectable({ providedIn: 'root' })
export class MasterService {
  private readonly api = inject(ApiService);
  private readonly resource = 'api/Master';

  /** Estado con la respuesta cruda del maestro (`null` hasta la primera carga). */
  private readonly master = signal<MasterData | null>(null);

  /** Petición compartida en vuelo, para evitar llamadas duplicadas. */
  private request$?: Observable<MasterData>;

  /** Datos maestros crudos (solo lectura). */
  readonly data = this.master.asReadonly();

  /** Opciones para el dropdown de tipo de evento. */
  readonly eventTypeOptions = computed<SelectOption[]>(() =>
    (this.master()?.tipoEventos ?? []).map(toOption),
  );

  /** Opciones para el dropdown de estado de evento. */
  readonly eventStatusOptions = computed<SelectOption[]>(() =>
    (this.master()?.eventosEstados ?? []).map(toOption),
  );

  /** Opciones para el dropdown de estado de reserva. */
  readonly reservationStatusOptions = computed<SelectOption[]>(() =>
    (this.master()?.reservasestados ?? []).map(toOption),
  );

  /** Opciones para el dropdown de venue/sede. */
  readonly venueOptions = computed<SelectOption[]>(() =>
    (this.master()?.venues ?? []).map((venue: Venue) => ({
      label: venue.name,
      value: venue.id,
    })),
  );

  /**
   * Carga los datos maestros una única vez. Las llamadas posteriores reutilizan
   * el valor ya almacenado o la petición en vuelo (`shareReplay`), optimizando
   * la app y evitando peticiones repetidas a `GET /api/Master`.
   */
  load(): Observable<MasterData> {
    const current = this.master();
    if (current) {
      return of(current);
    }
    if (!this.request$) {
      this.request$ = this.api.get<MasterData>(this.resource).pipe(
        tap((data) => this.master.set(data)),
        shareReplay(1),
      );
    }
    return this.request$;
  }
}
