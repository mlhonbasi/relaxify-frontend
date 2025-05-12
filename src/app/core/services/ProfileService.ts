import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'https://localhost:44399/api/Profile'; // kendi backend adresine göre güncelle

  constructor(private http: HttpClient) {}

  /**
   * Ad Soyad güncelleme işlemi
   */
  changeFullName(name: string, surname: string): Observable<any> {
    const body = { name, surname };
    return this.http.put(`${this.apiUrl}/ChangeName`, body);
  }

  /**
   * Şifre güncelleme işlemi
   */
  changePassword(password: string): Observable<any> {
    const body = { password };
    return this.http.put(`${this.apiUrl}/ChangePassword`, body);
  }
}
