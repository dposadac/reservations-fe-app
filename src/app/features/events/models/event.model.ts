import { QueryParams } from '../../../shared/models';
import { EventType } from './event-type.enum';

/**
 * Modelo de dominio de un evento.
 * Coincide con el contrato esperado por el API (`/events`).
 *
 * `type`, `venue` y `status` referencian ids de los catálogos maestros
 * (`GET /api/Master`), cuyas etiquetas se resuelven vía `MasterService`.
 */
export interface EventItem {
  id?: number;
  title?: string;
  /** Valor del enum `EventType` (1=Conferencia, 2=Taller, 3=Concierto). */
  type?: EventType;
  venueId?: string;
  venueName?: string;
  maximumCapacity?: number;
  startDate?: string;
  endDate?: string;
  ticketPrice?: number;
  eventTypeId?: string,
  eventTypeName?: string,
  eventStatusId?: string;
  eventStatusName?: string;
  status?: string;
}

/** Payload para crear un evento (el `id` lo asigna el back). */
export type CreateEvent = Omit<EventItem, 'id'>;

/** Payload para actualizar parcialmente un evento. */
export type UpdateEvent = Partial<CreateEvent>;

/**
 * Filtros de búsqueda de la pantalla de Eventos.
 * Extiende `QueryParams` para serializarse directamente como `HttpParams`.
 */
export interface EventFilters extends QueryParams {
  type?: string;
  venue?: string;
  status?: string;
  title?: string;
  dateFrom?: string;
  dateTo?: string;
}

/** Datos del reporte de un evento. */
export interface EventReport {
  eventId: string,
  maximumCapacity: number,
  ticketsSold: 1,
  availableTickets: number,
  occupancyPercentage: number,
  totalRevenue: number,
  eventStatusName: string
}
