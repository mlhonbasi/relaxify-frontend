import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import {MusicContentDto} from '../../models/music-content-dto.model';
import {UpdateMusicContentRequest} from '../../models/updatemusiccontentreq-model';
import { CreateMusicContentRequest } from '../../models/createmusiccontentreq-model';

@Injectable({ providedIn: 'root' })
export class MusicService {
  constructor(private http: HttpClient) {}

  getById(contentId: string): Observable<MusicContentDto> {
    return this.http.get<MusicContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MUSIC}/${contentId}`);
  }

  update(contentId: string, req: UpdateMusicContentRequest): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MUSIC}/${contentId}`, req);
  }

  create(request: CreateMusicContentRequest): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.MUSIC}`, request);
  }
}
