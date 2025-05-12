import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ProfileService} from '../../core/services/ProfileService'; // ✅ ngModel için
import {Router} from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  imports: [
    CommonModule,
    FormsModule,
  ]
})
export class ProfileComponent {
  name: string = '';
  surname: string = '';
  password: string = '';
  passwordChanged = false;

  constructor(private profileService : ProfileService, private router: Router) { }

  onFullNameSubmit() {
    this.profileService.changeFullName(this.name, this.surname).subscribe({
      next: (response) => {
        console.log('✅ Ad Soyad güncellemesi başarılı!', response);
      },
      error: (err) => {
        console.log('❌ Ad Soyad güncelleme hatası:', err);
        alert("Güncelleme başarısız. Bilgilerinizi kontrol edin.");
      }

    })
  }

  onPasswordSubmit() {
    this.profileService.changePassword(this.password).subscribe({
      next: (response) => {console.log('✅ Parola güncellemesi başarılı!', response)
        this.passwordChanged = true;},
      error: (err) => {console.log('❌ Parola güncelleme hatası:', err);
        alert("Güncelleme başarısız. Bilgilerinizi kontrol edin.");}
    })
  }
}
