import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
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
  constructor(private http: HttpClient) {}

  toggleFavoriteBreathing(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BREATHING}/toggle-favorite`,
      { contentId }
    );
  }

  toggleFavoriteMeditation(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.MEDITATION}/toggle-favorite`,
      { contentId }
    );
  }

  toggleFavoriteMusic(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.MUSIC}/toggle-favorite`,
      { contentId }
    );
  }

  toggleFavoriteGame(contentId: string): Observable<{ success: boolean; isFavorite: boolean }> {
    return this.http.post<{ success: boolean; isFavorite: boolean }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.GAME}/toggle-favorite`,
      { contentId }
    );
  }

  logContentUsage(log: LogRequest): Observable<any> {
    return this.http.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.CONTENT_LOG}`, log);
  }

  uploadFeedback(feedback: FeedbackRequest): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FEEDBACK.BASE}`,
      feedback
    );
  }

  getAll(): Observable<ContentDto[]> {
    return this.http.get<ContentDto[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BASE}`);
  }

  getById(id: string): Observable<ContentDto> {
    return this.http.get<ContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BASE}/${id}`);
  }

  update(id: string, request: UpdateContentRequest): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BASE}/${id}`, request);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BASE}/${id}`);
  }

  getMusicSummary(range: SummaryRange = 'week'): Observable<MusicSummary> {
    return this.http.get<MusicSummary>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FEEDBACK.MUSIC_SUMMARY}?range=${range}`);
  }

  getMusicFeedbackDistribution(): Observable<MusicFeedbackDistribution> {
    return this.http.get<MusicFeedbackDistribution>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FEEDBACK.MUSIC_DISTRIBUTION}`);
  }

  getFeedbackDetails(type: number): Observable<MusicFeedbackDetail[]> {
    return this.http.get<MusicFeedbackDetail[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FEEDBACK.MUSIC_DETAILS}?type=${type}`);
  }
  logMeditationSteps(request: {
    contentId: string;
    stepDurations: { stepIndex: number; durationInSeconds: number }[];
  }): Observable<{ success: boolean }> {
    return this.http.post<{ success: boolean }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.CONTENT_LOG}/log-steps`,
      request
    );
  }

}
