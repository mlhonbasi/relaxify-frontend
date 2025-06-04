import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import{BreathingDetailModel} from '../../models/breathing-detail.model';
import{BreathingContentDto} from '../../models/breathing-content-dto.model';
import{UpdateBreathingContentRequest} from '../../models/updatebreathingcontentreq-model';
import{CreateBreathingContentRequest} from '../../models/createbreathingcontentreq-model';
import {API_CONFIG} from '../config/api.config';

@Injectable({
  providedIn: 'root'
})


export class BreathingService {
  constructor(private http: HttpClient) {}
  getById(contentId: string): Observable<BreathingDetailModel> {
    return this.http.get<BreathingDetailModel>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BREATHING}/${contentId}`);
  }

  getAdminById(contentId: string): Observable<BreathingContentDto> {
    return this.http.get<BreathingContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.BREATHING}/${contentId}`);
  }

  // 🔁 Admin güncelleme
  update(contentId: string, request: UpdateBreathingContentRequest): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.BREATHING}/${contentId}`, request);
  }

  // ➕ Admin oluşturma
  create(request: CreateBreathingContentRequest): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.BREATHING}`, request);
  }
}

