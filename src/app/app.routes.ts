import { Routes } from '@angular/router';
import { IntroComponent} from './pages/intro/intro.component';
import {EmptyComponent} from './pages/empty/empty.component';

export const routes: Routes = [
  { path: '', component: IntroComponent },
  {path: 'empty', component: EmptyComponent},
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent) }
];
