import { Injectable, inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root',
})

export class AuthService {
  private http = inject(HttpClient);
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.isLoggedIn());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  login(email: string, password: string): Observable<any> {
    const body = {
      email: email,
      password: password
    };

    return this.http.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.LOGIN}`, body);
  }

  setLoginState(isLoggedIn: boolean): void {
    this.isLoggedInSubject.next(isLoggedIn);
  }

  register(email:string , name:string, surname:string, password:string, confirmPassword: string): Observable<any> {
    const body = {
      email: email,
      name: name,
      surname: surname,
      password: password,
      confirmPassword: confirmPassword
    };

    return this.http.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AUTH.REGISTER}`, body);
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('tokenExpire');
    localStorage.removeItem('earnedBadges'); // 🧼 Rozet kazanç bilgisi temizlenir
    this.setLoginState(false);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('accessToken');
    if (!token) return false;

    // tokenExpire yoksa (ör. mobil webview köprüsüyle girilen oturumlar
    // 'expireDate' anahtarını kullanıyor) süre kontrolü atlanır, token varlığı yeterli sayılır.
    const expireAt = parseInt(localStorage.getItem('tokenExpire') || '', 10);
    if (!isNaN(expireAt) && Date.now() > expireAt) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('tokenExpire');
      return false;
    }

    return true;
  }
}
