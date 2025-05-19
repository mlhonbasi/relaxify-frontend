import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {LogRequest} from '../../models/log-request.model';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiBreathingUrl = 'https://localhost:44399/api/breathingcontent';
  private apiMeditationUrl:string = "https://localhost:44399/api/meditationcontent";
  private apiMusicUrl:string = "https://localhost:44399/api/musiccontent";
  private apiGameUrl :string ="https://localhost:44399/api/gamecontent";
  constructor(private http: HttpClient) {}

  toggleFavoriteBreathing(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${this.apiBreathingUrl}/toggle-favorite`,
      { contentId }
    );
  }
  toggleFavoriteMeditation(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${this.apiMeditationUrl}/toggle-favorite`,
      { contentId }
    );
  }
  toggleFavoriteMusic(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${this.apiMusicUrl}/toggle-favorite`,
      { contentId }
    );
  }
  toggleFavoriteGame(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${this.apiGameUrl}/toggle-favorite`,
      { contentId }
    );
  }
  logContentUsage(log: LogRequest): Observable<any> {
    return this.http.post('https://localhost:44399/api/usercontentlog', log);
  }


}
