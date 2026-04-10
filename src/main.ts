// Solo esto es necesario en versiones actuales
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Asegúrate de que el archivo sea app.ts y la clase se llame App

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));