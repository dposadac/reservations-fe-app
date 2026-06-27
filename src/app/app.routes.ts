import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shared/components/layout/layout').then((m) => m.Layout),
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      {
        path: 'events',
        loadChildren: () => import('./features/events/events.routes').then((m) => m.eventsRoutes),
      },
      {
        path: 'reservations',
        loadChildren: () =>
          import('./features/reservations/reservations.routes').then((m) => m.reservationsRoutes),
      },
      {
        path: 'todos',
        loadChildren: () => import('./features/todo/todo.routes').then((m) => m.todoRoutes),
      },
    ],
  },
  { path: '**', redirectTo: 'events' },
];
