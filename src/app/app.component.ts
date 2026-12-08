import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {NavbarComponent} from './custom-components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  debugToken: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Mobil uygulama (WebView) giriş token'ını bu köprüyle iletiyor. WebView'in enjekte ettiği
    // mesajlar ya sayfanın kendi origin'inden ya da origin'siz (sayfa içinde üretilmiş) gelir.
    // Başka bir siteden (açan pencere, iframe) gelen mesajla token yazılmasına izin verme.
    window.addEventListener('message', (event: MessageEvent) => {
      if (event.origin !== '' && event.origin !== window.location.origin) return;
      try {
        let data: any;

        // Hem string hem object olabilir
        if (typeof event.data === 'string') {
          data = JSON.parse(event.data);
        } else {
          data = event.data;
        }

        // Token geldiyse işle
        if (data && data.accessToken && data.expireDate) {
          this.debugToken = data.accessToken;

          localStorage.setItem('accessToken', data.accessToken);
          localStorage.setItem('expireDate', data.expireDate);

          // Eğer login sayfasındaysa anasayfaya yönlendir
          if (this.router.url.includes('/login')) {
            this.router.navigateByUrl('/home');
          }
        }
      } catch (e) {
        console.log('❌ Geçersiz mesaj:', e);
        this.debugToken = 'Geçersiz mesaj geldi';
      }
    });
  }
}
