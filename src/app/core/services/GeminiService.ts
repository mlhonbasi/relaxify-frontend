import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GeminiChatService {
  private apiUrl = 'https://localhost:44399/api/gemini/ask';

  constructor(private http: HttpClient) {}

  sendPrompt(promptObject: any): Observable<{ response: string }> {
    return this.http.post<{ response: string }>(this.apiUrl, promptObject);
  }

}
