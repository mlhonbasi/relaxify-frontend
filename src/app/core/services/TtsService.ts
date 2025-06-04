import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class TtsService {
  constructor(private http: HttpClient) {}

  getSpeech(text: string): Observable<Blob> {
    return this.http.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.TTS.SPEECH}`, { text }, { responseType: 'blob' });
  }
}
