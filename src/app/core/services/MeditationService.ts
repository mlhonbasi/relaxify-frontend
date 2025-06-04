import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { MeditationContentDto } from '../../models/meditation-content-dto.model';
import { UpdateMeditationContentRequest } from '../../models/updatemeditationcontentreq-model';
import { CreateMeditationContentRequest } from '../../models/createmeditationcontentreq-model';

@Injectable({
  providedIn: 'root'
})
export class MeditationService {
  constructor(private http: HttpClient) {}

  getById(contentId: string): Observable<MeditationContentDto> {
    return this.http.get<MeditationContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MEDITATION}/${contentId}`);
  }

  update(contentId: string, req: UpdateMeditationContentRequest): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MEDITATION}/${contentId}`, req);
  }

  create(request: CreateMeditationContentRequest): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MEDITATION}`, request);
  }
}
