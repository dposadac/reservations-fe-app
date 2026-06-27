import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // Las pantallas de eventos y reservas son interactivas y se apoyan en
    // componentes de overlay de PrimeNG (select, datepicker, dialog, menu) que
    // no son serializables durante el prerender (hidratación). Se renderizan en
    // el cliente para evitar errores de hidratación (NG0502).
    path: '**',
    renderMode: RenderMode.Client,
  },
];
