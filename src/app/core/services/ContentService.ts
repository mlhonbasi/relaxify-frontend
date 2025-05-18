import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiBreathingUrl = 'https://localhost:44399/api/breathingcontent';

  constructor(private http: HttpClient) {}

  toggleFavoriteBreathing(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${this.apiBreathingUrl}/toggle-favorite`,
      { contentId }
    );
  }
  toggleFavoriteMeditation(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `https://localhost:44399/api/meditation/toggle-favorite`,
      { contentId }
    );
  }

}
