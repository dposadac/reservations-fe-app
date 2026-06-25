import { Routes } from '@angular/router';

/**
 * Rutas de la feature TODO.
 * Se cargan de forma diferida (lazy) desde el enrutador raíz.
 */
export const todoRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/todo-list/todo-list').then((m) => m.TodoList),
    title: 'TODOs',
  },
];
