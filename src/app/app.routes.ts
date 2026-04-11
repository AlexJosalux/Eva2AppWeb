import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { StaffComponent } from './shared/staff/staff';
import { RegisterComponent } from './shared/register/register';
import { LoginComponent } from './shared/login/login';
import { HomeComponent } from './features/home/home';

export const routes: Routes = [
  { path: 'Home', component: HomeComponent },
  
];
