import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MeditationContentDto } from '../../models/meditation-content-dto.model';
import { UpdateMeditationContentRequest } from '../../models/updatemeditationcontentreq-model';
import { CreateMeditationContentRequest } from '../../models/createmeditationcontentreq-model';

@Injectable({
  providedIn: 'root'
})
export class MeditationService {
  private adminApi = 'https://localhost:44399/api/admin/meditationcontents';

  constructor(private http: HttpClient) {}

  getById(contentId: string): Observable<MeditationContentDto> {
    return this.http.get<MeditationContentDto>(`${this.adminApi}/${contentId}`);
  }

  update(contentId: string, req: UpdateMeditationContentRequest): Observable<void> {
    return this.http.put<void>(`${this.adminApi}/${contentId}`, req);
  }

  create(request: CreateMeditationContentRequest): Observable<void> {
    return this.http.post<void>(this.adminApi, request);
  }
}
