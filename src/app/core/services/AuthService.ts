import { Injectable, inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private apiUrl = 'https://localhost:44399/api'; // 🔁 backend api base url

    private http = inject(HttpClient);

  login(email: string, password: string): Observable<any> {
    const body = {
      email: email,
      password: password
    };

    return this.http.post(`${this.apiUrl}/Auth/Login`, body);
  }
  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('tokenExpire');
    localStorage.removeItem('earnedBadges'); // 🧼 Rozet kazanç bilgisi temizlenir
  }


  register(email:string , name:string, surname:string, password:string, confirmPassword: string): Observable<any> {
    const body = {
      email: email,
      name: name,
      surname: surname,
      password: password,
      confirmPassword: confirmPassword
    };

    return this.http.post(`${this.apiUrl}/Auth/Register`, body);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('accessToken');
    const expireAt = parseInt(localStorage.getItem('tokenExpire') || '0', 10);

    if (!token || Date.now() > expireAt) {
      // Token süresi dolmuşsa temizle
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenExpire');
      return false;
    }
    return true;
  }
}
