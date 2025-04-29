import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {AuthService} from '../../../core/services/AuthService';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name = '';
  surname = '';
  email = '';
  password = '';
  rePassword = '';

  constructor(private authService : AuthService,) { }
  onSubmit() {
    this.authService.register(this.email, this.name, this.surname, this.password, this.rePassword).subscribe({
      next: () => {
        console.log('✅ Kayıt başarılı:',);
        console.log({
          email: this.email,
          name: this.name,
          surname: this.surname,
          password: this.password,
          confirmPassword: this.rePassword
        });
        // 🔄 İleride başka sayfaya yönlendirme de buradan yapılabilir
      },
      error: (err) => {
        console.error('❌ Giriş hatası:', err);
        alert("Giriş başarısız. Bilgilerinizi kontrol edin.");
      }
    });
  }
}
