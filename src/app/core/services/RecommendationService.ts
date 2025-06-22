import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { API_CONFIG} from '../config/api.config';

@Injectable({ providedIn: 'root' })
export class RecommendationService {
  constructor(private http: HttpClient) {}
  getRecommendedContent(): Observable<any> {
    return this.http.get<any>(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RECOMMENDATION.RECOMMENDATION}/recommendation-input`
    );
  }
  // getRecommendedContent(): Observable<any> {
  //   return this.http.get<any>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RECOMMENDATION.RECOMMENDATION}/recommendation-input`)
  //     .pipe(
  //       switchMap(input =>
  //         this.http.post<{ recommendedContentId: string }>(
  //           `${API_CONFIG.BASE_FLASK_URL}`, input
  //         )
  //       ),
  //       switchMap(res =>
  //         this.http.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.CONTENTS}/${res.recommendedContentId}`)
  //       )
  //     );
  // }
}
