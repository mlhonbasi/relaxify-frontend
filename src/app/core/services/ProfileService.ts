import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {API_CONFIG} from '../config/api.config';
@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor(private http: HttpClient) {}

  /**
   * Ad Soyad güncelleme işlemi
   */
  changeFullName(name: string, surname: string): Observable<any> {
    const body = { name, surname };
    return this.http.put(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PROFILE.PROFILE}/ChangeName`, body);
  }

  /**
   * Şifre güncelleme işlemi
   */
  changePassword(password: string): Observable<any> {
    const body = { password };
    return this.http.put(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PROFILE.PROFILE}/ChangePassword`, body);
  }
}
