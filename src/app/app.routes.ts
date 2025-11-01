import { Routes } from '@angular/router';
import { Register } from './components/pages/register/register';
import { Login } from './components/pages/login/login';
import { Dashboard } from './components/pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
];
