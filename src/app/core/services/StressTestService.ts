import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { StressSummary } from '../../models/stress-summary.model';
import { UsageStats } from '../../models/usage-stats.model';
import { ProgressStats } from '../../models/progress-stats.model';
import { SetUserGoalRequest } from '../../models/goal.model';

@Injectable({
  providedIn: 'root'
})
export class StressTestService {
  private readonly baseUrl = 'https://localhost:44399/api/stress';
  private readonly testResultUrl = 'https://localhost:44399/api/stresstestresult';
  private readonly goalUrl = 'https://localhost:44399/api/usergoal';

  constructor(private http: HttpClient) {}

  getQuestions(): Observable<any[]> {
    return this.http.get<any[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.STRESS.QUESTIONS}`);
  }
  submitResult(score: number, stressLevel: string): Observable<any> {
    const body = { score, stressLevel };
    return this.http.post(`${this.testResultUrl}/submit`, body);
  }
  getUserResults(filter: 'daily' | 'weekly' | 'monthly'): Observable<any[]> {
    return this.http.get<any[]>(`${this.testResultUrl}/user-results?filter=${filter}`);
  }
  getUsageStats(filter: 'daily' | 'weekly' | 'monthly'): Observable<UsageStats> {
    return this.http.get<UsageStats>(`${this.testResultUrl}/../usercontentlog/usagestats?filter=${filter}`);
  }

  // getUserResults(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.testResultUrl}/user-results`);
  // }

  getLastResult(): Observable<any> {
    return this.http.get(`${this.testResultUrl}/last`);
  }
  getCategoryUsage(filter: 'daily' | 'weekly' | 'monthly'): Observable<any[]> {
    return this.http.get<any[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.CONTENT_LOG}/getcategoryusage?filter=${filter}`);
  }

  getProgressStats(): Observable<ProgressStats[]> {
    return this.http.get<ProgressStats[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER.CONTENT_LOG}/progress`);
  }

  // getCategoryUsage(): Observable<any[]> {
  //   return this.http.get<any[]>('https://localhost:44399/api/usercontentlog/getcategoryusage');
  // }

  getSummary(filter: 'daily' | 'weekly' | 'monthly'): Observable<StressSummary> {
    return this.http.get<StressSummary>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.STRESS.TEST_RESULT}/summary?filter=${filter}`);
  }

  setOrUpdateGoal(request: SetUserGoalRequest): Observable<any> {
    return this.http.post(`${this.goalUrl}`, request);
  }
}
