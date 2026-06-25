import { EnvironmentProviders } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

/**
 * Configuración transversal de PrimeNG.
 *
 * Se expone como `EnvironmentProviders` para registrarla en `app.config.ts`
 * sin acoplar la configuración del tema a cada componente.
 */
export function providePrimeNgConfig(): EnvironmentProviders {
  return providePrimeNG({
    theme: {
      preset: Aura,
      options: {
        // Evita que las clases utilitarias de Tailwind/otros pisen los estilos
        // de PrimeNG: las variables del tema se inyectan bajo `.app-dark`.
        darkModeSelector: '.app-dark',
      },
    },
    ripple: true,
  });
}
