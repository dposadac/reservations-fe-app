import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';

import { routes } from './app.routes';
import { providePrimeNgConfig } from './shared/config';
import { MasterService } from './shared/services';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withFetch()),
    providePrimeNgConfig(),
    // Carga transversal de los datos maestros (combos) al iniciar la app.
    provideAppInitializer(() => inject(MasterService).load()),
  ],
};
