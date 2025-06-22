import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class StressPredictionService {
  constructor(private http: HttpClient) {}

  getPredictedStress(): Observable<number> {
    return this.http.get<{ predictedStress: number }>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.STRESS.PREDICT}`
    ).pipe(map(res => res.predictedStress));;
  }
}
