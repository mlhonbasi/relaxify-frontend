import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GameContentDto } from '../../models/game-list.model';
import { UpdateGameContentRequest } from '../../models/updategamecontentreq';
import { CreateGameContentRequest } from '../../models/creategamecontentreq-model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly baseUrl = 'https://localhost:44399/api/gamecontent';
  private readonly adminApi = 'https://localhost:44399/api/admin/gamecontents';

  constructor(private http: HttpClient) {}

  // 🎮 Tüm oyunları getir
  getAllGames(): Observable<GameContentDto[]> {
    return this.http.get<GameContentDto[]>(this.baseUrl);
  }

  // 📄 ID ile tek bir oyun getir
  getById(contentId: string): Observable<GameContentDto> {
    return this.http.get<GameContentDto>(`${this.baseUrl}/${contentId}`);
  }

  getAdminById(contentId: string): Observable<GameContentDto> {
    return this.http.get<GameContentDto>(`${this.adminApi}/${contentId}`);
  }

  update(contentId: string, req: UpdateGameContentRequest): Observable<void> {
    return this.http.put<void>(`${this.adminApi}/${contentId}`, req);
  }

  create(request: CreateGameContentRequest): Observable<void> {
    return this.http.post<void>(this.adminApi, request);
  }
}
