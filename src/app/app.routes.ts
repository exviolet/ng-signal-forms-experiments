import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Feedback } from './auth/feedback/feedback';
import { Register } from './auth/register/register';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Login, pathMatch: 'full' },
  { path: 'feedback', component: Feedback },
  { path: 'register', component: Register },
  { path: 'dashboard', component: Dashboard },
];
