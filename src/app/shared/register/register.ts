import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Usuario } from '../../models/usuario';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
  export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  nuevoUsuario: Usuario = { username: '', password: '' };

  onSubmit() {
    this.authService.register(this.nuevoUsuario).subscribe({
      next: () => {
        alert('Registro exitoso. Ahora inicia sesión.');
        this.router.navigate(['/home']);
      },
      error: (err) => console.error('Error al registrar', err)
    });
  }
}
