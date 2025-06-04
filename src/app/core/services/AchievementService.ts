import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

export interface Achievement {
  name: string;
  icon: string;
  description: string;
  achieved: boolean;
  achievedAt?: string;
  type: string;

  isNewThisSession: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AchievementService {
  constructor(private http: HttpClient) {}

  getAchievements(): Observable<Achievement[]> {
    return this.http.get<Achievement[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.ACHIEVEMENT}`);
  }

  markAsSeen(): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.ACHIEVEMENT}/mark-seen`, {});
  }
}
