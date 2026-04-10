import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = { username: '', password: '' };

  onLogin() {
    this.authService.login(this.credentials.username, this.credentials.password).subscribe(success => {
      if (success) {
        this.router.navigate(['/staff']);
      } else {
        alert('Credenciales incorrectas');
      }
    });
  }
}
