import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Feedback } from './auth/feedback/feedback';

export const routes: Routes = [
  { path: '', component: Login, pathMatch: 'full' },
  { path: 'feedback', component: Feedback },
];
