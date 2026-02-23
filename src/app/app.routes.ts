import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [

  // Auth pages
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected Admin Dashboard
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [authGuard]
  },

  // Default
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // 404
  { path: '**', redirectTo: 'login' }
];
