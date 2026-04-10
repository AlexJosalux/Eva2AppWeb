import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';
import { Observable, map, catchError, of, tap } from 'rxjs';
import { firebaseConfig } from '../config/firebase.config';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private http = inject(HttpClient);

  // Link de tu Firebase centralizado
  private readonly API_URL = firebaseConfig.databaseURL;

  // Estado reactivo: Control dinámico de visibilidad
  public sesionIniciada = signal<boolean>(localStorage.getItem('sesion') === 'true');
  public usuarioLogueado = signal<Usuario | null>(
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null
  );

  /**
   * REGISTRO (Punto 2 del planteamiento)
   * Realiza un POST a Firebase para guardar el usuario
   */
  register(nuevoUsuario: Usuario): Observable<any> {
    // Firebase REST API requiere .json al final
    return this.http.post(`${this.API_URL}/usuarios.json`, nuevoUsuario);
  }

  /**
   * LOGIN (Punto 3 del planteamiento)
   * Valida las credenciales contra la base de datos de Firebase
   */
  login(username: string, password: string): Observable<boolean> {
    return this.http.get<{ [key: string]: Usuario }>(`${this.API_URL}/usuarios.json`).pipe(
      map(usuariosObj => {
        if (!usuariosObj) return null;

        // Convertimos el objeto de Firebase en una lista para buscar
        const usuariosArray = Object.keys(usuariosObj).map(key => ({
          ...usuariosObj[key],
          id: key
        }));

        // Buscamos coincidencia exacta de username y password
        return usuariosArray.find(u => u.username === username && u.password === password) || null;
      }),
      tap(usuarioEncontrado => {
        if (usuarioEncontrado) {
          // Guardamos persistencia local
          localStorage.setItem('sesion', 'true');
          localStorage.setItem('user', JSON.stringify(usuarioEncontrado));

          // Actualizamos el estado para que el Navbar y Home reaccionen
          this.sesionIniciada.set(true);
          this.usuarioLogueado.set(usuarioEncontrado);
        }
      }),
      // Retornamos true si el login fue exitoso
      map(user => !!user),
      catchError(() => of(false))
    );
  }

  /**
   * LOGOUT
   * Limpia el estado y redirige al Home
   */
  logout() {
    localStorage.clear();
    this.sesionIniciada.set(false);
    this.usuarioLogueado.set(null);
    this.router.navigate(['/home']);
  }

  /**
   * Método para el AUTH GUARD (Punto 4)
   */
  // En auth.service.ts
estaAutenticado(): boolean {
  return this.sesionIniciada();
}
}