import { Routes } from '@angular/router';

/**
 * Rutas de la feature Eventos.
 * Se cargan de forma diferida (lazy) desde el enrutador raíz.
 */
export const eventsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/event-list/event-list').then((m) => m.EventList),
    title: 'Eventos',
  },
  {
    path: 'create',
    loadComponent: () => import('./pages/event-create/event-create').then((m) => m.EventCreate),
    title: 'Crear evento',
  },
  {
    path: ':id/report',
    loadComponent: () => import('./pages/event-report/event-report').then((m) => m.EventReport),
    title: 'Reporte de evento',
  },
];
