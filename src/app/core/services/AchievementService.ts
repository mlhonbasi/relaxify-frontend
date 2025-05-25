import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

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
  private readonly baseUrl = 'https://localhost:44399/api/userachievement';

  constructor(private http: HttpClient) {}

  getAchievements(): Observable<Achievement[]> {
    return this.http.get<Achievement[]>(this.baseUrl);
  }
  markAsSeen(): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/mark-seen`, {});
  }

}
