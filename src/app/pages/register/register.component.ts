import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {AuthService} from '../../core/services/AuthService';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name = '';
  surname = '';
  email = '';
  password = '';
  rePassword = '';

  constructor(private authService : AuthService, private router:Router) { }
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
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('❌ Giriş hatası:', err);
        alert("Giriş başarısız. Bilgilerinizi kontrol edin.");
      }
    });
  }
}
