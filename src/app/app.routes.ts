import { Routes } from '@angular/router';
import { IntroComponent} from './pages/intro/intro.component';
import {EmptyComponent} from './pages/empty/empty.component';
import {AuthGuard} from './core/guards/auth.guard';
import {GuestGuard} from './core/guards/guest.guard';
import {AdminGuard} from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', component: IntroComponent , canActivate: [GuestGuard] },
  { path: 'empty', component: EmptyComponent},
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent), canActivate: [GuestGuard]  },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent), canActivate: [AuthGuard] },
  { path: 'register', loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent), canActivate: [GuestGuard] },
  { path: 'profile', loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent), canActivate: [AuthGuard] },
  { path: 'breathing-modules', loadComponent: () => import('./pages/contents/breathing-content/breathing-list/breathing-list.component').then(m => m.BreathingListComponent), canActivate: [AuthGuard] },
  { path: 'meditation-modules', loadComponent: () => import('./pages/contents/meditation-content/meditation-list/meditation-list.component').then(m => m.MeditationListComponent), canActivate: [AuthGuard] },
  { path: 'breathing-details/:id', loadComponent: () => import('./pages/contents/breathing-content/breathing-details/breathing-details.component').then(m => m.BreathingDetailsComponent), canActivate: [AuthGuard] },
  { path: 'meditation-details/:id', loadComponent: () => import('./pages/contents/meditation-content/meditation-details/meditation-details.component').then(m => m.MeditationDetailsComponent), canActivate: [AuthGuard] },
  { path: 'music-modules', loadComponent: () => import('./pages/contents/music-content/music-list/music-list.component').then(m => m.MusicListComponent), canActivate: [AuthGuard] },
  { path: 'sand-game', loadComponent: () => import('./pages/contents/game-content/sand-game/sand-game.component').then(m => m.SandGameComponent), canActivate: [AuthGuard] },
  { path: 'games', loadComponent: () => import('./pages/contents/game-content/game-list/game-list.component').then(m => m.GameListComponent), canActivate: [AuthGuard] },
  { path: 'games/:id', loadComponent: () => import('./pages/contents/game-content/game-play-wrapper.component').then(m => m.GamePlayWrapperComponent), canActivate: [AuthGuard] },
  { path: 'stress-test', loadComponent: () => import('./pages/stress-test/stress-test.component').then(m => m.StressTestComponent), canActivate: [AuthGuard] },
  { path: 'stress-report', loadComponent: () => import('./pages/stress-report/stress-report.component').then(m => m.StressReportComponent), canActivate: [AuthGuard] },
  { path: 'admin/contents', loadComponent: () => import('./pages/admin/content-list/content-list.component').then(m => m.ContentListComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/breathing/create', loadComponent: () => import('./pages/admin/breathing-create/breathing-create.component').then(m => m.BreathingCreateComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/breathing/:id', loadComponent: () => import('./pages/admin/breathing-edit/breathing-edit.component').then(m => m.BreathingEditComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/meditation/create', loadComponent: () => import('./pages/admin/meditation-create/meditation-create.component').then(m => m.MeditationCreateComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/meditation/:id', loadComponent: () => import('./pages/admin/meditation-edit/meditation-edit.component').then(m => m.MeditationEditComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/music/create', loadComponent: () => import('./pages/admin/music-create/music-create.component').then(m => m.MusicCreateComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/music/:id', loadComponent: () => import('./pages/admin/music-edit/music-edit.component').then(m => m.MusicEditComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/game/create', loadComponent: () => import('./pages/admin/game-create/game-create.component').then(m => m.GameCreateComponent), canActivate: [AdminGuard] },
  { path: 'admin/contents/game/:id', loadComponent: () => import('./pages/admin/game-edit/game-edit.component').then(m => m.GameEditComponent), canActivate: [AdminGuard] },

];
