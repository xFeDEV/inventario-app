// IA-CONSULTA: Configuración de providers para Angular 21 standalone con PrimeNG y HttpClient
// IA-SUGERENCIA: Usar providePrimeNG con tema Aura, provideHttpClient y provideAnimationsAsync
// IA-DECISION: Aura es el tema moderno por defecto de PrimeNG. provideAnimationsAsync
//   habilita animaciones de forma lazy (mejor performance). provideHttpClient es necesario
//   para que el InventarioService consuma la API REST del backend.

import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: Aura,
      },
    }),
  ],
};
