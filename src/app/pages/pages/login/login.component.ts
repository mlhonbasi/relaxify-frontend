import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {AuthService} from '../../../core/services/AuthService';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService : AuthService,) { }
  onSubmit() {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('✅ Giriş başarılı:', response);

        // 🔐 Token'ı localStorage'a kaydet
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('expireDate', response.expireDate);
        // 🔄 İleride başka sayfaya yönlendirme de buradan yapılabilir
      },
      error: (err) => {
        console.error('❌ Giriş hatası:', err);
        alert("Giriş başarısız. Bilgilerinizi kontrol edin.");
      }
    });
  }

}
