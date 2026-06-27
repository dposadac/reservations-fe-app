import { Routes } from '@angular/router';

/**
 * Rutas de la feature Reservas.
 * Se cargan de forma diferida (lazy) desde el enrutador raíz.
 */
export const reservationsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/reservation-list/reservation-list').then((m) => m.ReservationList),
    title: 'Reservas',
  },
];
