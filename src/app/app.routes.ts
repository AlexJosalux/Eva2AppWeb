import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { StaffComponent } from './shared/staff/staff';
import { RegisterComponent } from './shared/register/register';
import { LoginComponent } from './shared/login/login';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'staff', component: StaffComponent, canActivate: [authGuard] },
  
  // 
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];
