import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {Router, RouterLink} from '@angular/router';  //
import {AuthService} from '../../core/services/AuthService';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService : AuthService, private router: Router) { }
  onSubmit() {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('✅ Giriş başarılı:', response);

        // 🔐 Token'ı localStorage'a kaydet
        localStorage.setItem('accessToken', response.accessToken);

        const expireTimestamp = new Date(response.expireDate).getTime();
        localStorage.setItem('tokenExpire', expireTimestamp.toString());

        // Login state'ini güncelle
        this.authService.setLoginState(true);

        this.router.navigate(['/home']); //anasayfaya yönlendirme
      },
      error: (err) => {
        console.error('❌ Giriş hatası:', err);
        alert("Giriş başarısız. Bilgilerinizi kontrol edin.");
      }
    });
  }

}
