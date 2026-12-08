import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/AuthService';
import { isAdminFromToken } from '../utils/JwtHelper';

// Admin sayfalarını sadece Admin rolündeki kullanıcılara gösterir.
// Bu yalnızca arayüz içindir; admin uçları backend'de ayrıca rolle korunuyor.
@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }
    if (!isAdminFromToken()) {
      this.router.navigate(['/home']);
      return false;
    }
    return true;
  }
}
