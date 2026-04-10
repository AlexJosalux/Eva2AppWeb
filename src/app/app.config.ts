import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // <--- Cambia el nombre aquí
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http'; // 1. Importar

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // <--- Y aquí
    provideRouter(routes),
    provideHttpClient()
  ],
};