import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/AuthService';
import { Subscription } from 'rxjs';
import { isAdminFromToken } from '../../core/utils/JwtHelper';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isLoggedIn: boolean = false;
  isAdmin: boolean = false;
  username: string = '';
  private loginSubscription: Subscription;

  // Tema seçici için
  themes = [
    { value: 'light', label: 'Açık', icon: 'fa-sun' },
    { value: 'dark', label: 'Koyu', icon: 'fa-moon' },
    { value: 'forest', label: 'Orman', icon: 'fa-tree' },
    { value: 'ocean', label: 'Okyanus', icon: 'fa-water' },
    { value: 'sunset', label: 'Günbatımı', icon: 'fa-cloud-sun' },
    { value: 'vaporwave', label: 'Vaporwave', icon: 'fa-magic' },
  ];
  currentTheme: string = 'light';
  themeDropdownOpen: boolean = false;

  constructor(private authService: AuthService, private router: Router) {
    // Constructor'da ilk kontrol
    this.checkAuthStatus();
    this.loginSubscription = this.authService.isLoggedIn$.subscribe(
      isLoggedIn => {
        this.isLoggedIn = isLoggedIn;
        this.isAdmin = isLoggedIn && isAdminFromToken();
      }
    );
    // Tema durumu yükle
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.applyTheme();
  }

  ngOnInit(): void {
    // Sayfa yüklendiğinde tekrar kontrol
    this.checkAuthStatus();
    
    // LocalStorage değişikliklerini dinle
    window.addEventListener('storage', (event) => {
      if (event.key === 'accessToken') {
        this.checkAuthStatus();
      }
      if (event.key === 'theme') {
        this.currentTheme = event.newValue || 'light';
        this.applyTheme();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.loginSubscription) {
      this.loginSubscription.unsubscribe();
    }
  }

  checkAuthStatus(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.isAdmin = this.isLoggedIn && isAdminFromToken();
  }

  logout(): void {
    this.authService.logout();
    this.isLoggedIn = false;
    this.isAdmin = false;
    this.router.navigate(['/login']);
  }

  // Tema dropdown aç/kapa
  toggleThemeDropdown(): void {
    this.themeDropdownOpen = !this.themeDropdownOpen;
  }

  // Tema seç
  setTheme(theme: string): void {
    this.currentTheme = theme;
    localStorage.setItem('theme', theme);
    this.applyTheme();
    this.themeDropdownOpen = false;
  }

  // Temayı uygula
  applyTheme(): void {
    document.body.setAttribute('data-theme', this.currentTheme);
  }
}
