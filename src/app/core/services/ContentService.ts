import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {LogRequest} from '../../models/log-request.model';
import {ContentDto} from '../../models/contentdto-model';
import {UpdateContentRequest} from '../../models/updatecontentreq-model';
import {FeedbackRequest} from '../../models/feedback-request.model';
import {MusicSummary, SummaryRange} from '../../models/music-summary.model';
import {MusicFeedbackDistribution} from '../../models/music-feedback-distribution.model';
import {MusicFeedbackDetail} from '../../models/music-feedback-detail.model';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiBreathingUrl = 'https://localhost:44399/api/breathingcontent';
  private apiMeditationUrl:string = "https://localhost:44399/api/meditationcontent";
  private apiMusicUrl:string = "https://localhost:44399/api/musiccontent";
  private apiGameUrl :string ="https://localhost:44399/api/gamecontent";
  private adminApiUrl = 'https://localhost:44399/api/admin/contents';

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
  uploadFeedback(feedback: FeedbackRequest): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      'https://localhost:44399/api/feedback',
      feedback
    );
  }


// Tüm içerikleri getir
  getAll(): Observable<ContentDto[]> {
    return this.http.get<ContentDto[]>(this.adminApiUrl);
  }

// Tekil içerik getir
  getById(id: string): Observable<ContentDto> {
    return this.http.get<ContentDto>(`${this.adminApiUrl}/${id}`);
  }

// İçerik güncelle
  update(id: string, request: UpdateContentRequest): Observable<void> {
    return this.http.put<void>(`${this.adminApiUrl}/${id}`, request);
  }

// İçerik sil (soft delete)
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.adminApiUrl}/${id}`);
  }

  getMusicSummary(range: SummaryRange = 'week'): Observable<MusicSummary> {
    return this.http.get<MusicSummary>(`https://localhost:44399/api/feedback/music-summary?range=${range}`);

  }
  getMusicFeedbackDistribution(): Observable<MusicFeedbackDistribution> {
    return this.http.get<MusicFeedbackDistribution>('https://localhost:44399/api/feedback/music-distribution');
  }
  getFeedbackDetails(type: number): Observable<MusicFeedbackDetail[]> {
    return this.http.get<MusicFeedbackDetail[]>(`https://localhost:44399/api/feedback/music-feedback-details?type=${type}`);
  }

}
