import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class GeminiChatService {
  constructor(private http: HttpClient) {}

  sendPrompt(promptObject: any): Observable<{ response: string }> {
    return this.http.post<{ response: string }>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.GEMINI.ASK}`, promptObject);
  }
}
