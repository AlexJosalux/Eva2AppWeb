import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Importa el componente del Navbar (ajusta la ruta según tu carpeta)
import { NavBar } from './shared/nav-bar/nav-bar'; 
import { HomeComponent } from './features/home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Agrégalo aquí para que Angular lo reconozca en el HTML
  imports: [RouterOutlet, NavBar, HomeComponent], 
  templateUrl: './app.html',
})
export class App { }