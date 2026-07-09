import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG} from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class RecommendationService {
  constructor(private http: HttpClient) {}
  getRecommendedContent(): Observable<any> {
    return this.http.get<any>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RECOMMENDATION.RECOMMENDATION}/recommendation-input`
    );
  }
}
