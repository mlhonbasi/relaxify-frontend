import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import{BreathingDetailModel} from '../../models/breathing-detail.model';
import{BreathingContentDto} from '../../models/breathing-content-dto.model';
import{UpdateBreathingContentRequest} from '../../models/updatebreathingcontentreq-model';
import{CreateBreathingContentRequest} from '../../models/createbreathingcontentreq-model';

@Injectable({
  providedIn: 'root'
})


export class BreathingService {
  private adminApi = 'https://localhost:44399/api/admin/breathingcontents';
  constructor(private http: HttpClient) {}
  getById(contentId: string): Observable<BreathingDetailModel> {
    return this.http.get<BreathingDetailModel>(`https://localhost:44399/api/breathingcontent/${contentId}`);
  }

  getAdminById(contentId: string): Observable<BreathingContentDto> {
    return this.http.get<BreathingContentDto>(`${this.adminApi}/${contentId}`);
  }

  // 🔁 Admin güncelleme
  update(contentId: string, request: UpdateBreathingContentRequest): Observable<void> {
    return this.http.put<void>(`${this.adminApi}/${contentId}`, request);
  }

  // ➕ Admin oluşturma
  create(request: CreateBreathingContentRequest): Observable<void> {
    return this.http.post<void>(`${this.adminApi}`, request);
  }
}

