/** Estados posibles de una reserva. */
export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

/**
 * Modelo de dominio de una reserva.
 * Coincide con el contrato esperado por el API (`/reservations`).
 */
export interface Reservation {
  id?: number;
  eventId?: number;
  eventTitle?: string;
  purchaserName?: string;
  purchaserEmail?:string;
  city?: string;
  code?: string;
  quantity?: number;
  totalAmount?: number;
  status?: ReservationStatus;
  isForfeited?: boolean;
  reservationStatusId?:string;
  reservationStatusName?: string;
  cancelledAt?: string;
}

/** Payload para actualizar parcialmente una reserva (p. ej. su estado). */
export type UpdateReservation = Partial<Pick<Reservation, 'status'>>;
