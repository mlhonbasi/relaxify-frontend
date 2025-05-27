import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TtsService {
  private readonly apiUrl = 'https://localhost:44399/api/tts/speech'; // senin .NET endpoint’in

  constructor(private http: HttpClient) {}

  getSpeech(text: string): Observable<Blob> {
    return this.http.post(this.apiUrl, { text }, { responseType: 'blob' });
  }
}
