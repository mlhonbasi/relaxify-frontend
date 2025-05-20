import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StressTestService {
  private readonly baseUrl = 'https://localhost:44399/api/stress';
  private readonly testResultUrl = 'https://localhost:44399/api/stresstestresult';
  constructor(private http: HttpClient) {}

  getQuestions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/questions`);
  }
  submitResult(score: number, stressLevel: string): Observable<any> {
    const body = { score, stressLevel };
    return this.http.post(`${this.testResultUrl}/submit`, body);
  }

}
