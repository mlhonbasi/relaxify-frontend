import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';
import { GameContentDto } from '../../models/game-list.model';
import { UpdateGameContentRequest } from '../../models/updategamecontentreq';
import { CreateGameContentRequest } from '../../models/creategamecontentreq-model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  constructor(private http: HttpClient) {}

  // 🎮 Tüm oyunları getir
  getAllGames(): Observable<GameContentDto[]> {
    return this.http.get<GameContentDto[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.GAME}`);
  }

  // 📄 ID ile tek bir oyun getir
  getById(contentId: string): Observable<GameContentDto> {
    return this.http.get<GameContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.GAME}/${contentId}`);
  }

  getAdminById(contentId: string): Observable<GameContentDto> {
    return this.http.get<GameContentDto>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.GAME}/${contentId}`);
  }

  update(contentId: string, req: UpdateGameContentRequest): Observable<void> {
    return this.http.put<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.GAME}/${contentId}`, req);
  }

  create(request: CreateGameContentRequest): Observable<void> {
    return this.http.post<void>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.ADMIN.GAME}`, request);
  }
}
