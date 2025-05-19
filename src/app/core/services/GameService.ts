import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { GameContentDto } from '../../models/game-list.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly baseUrl = 'https://localhost:44399/api/gamecontent';

  constructor(private http: HttpClient) {}

  // 🎮 Tüm oyunları getir
  getAllGames(): Observable<GameContentDto[]> {
    return this.http.get<GameContentDto[]>(this.baseUrl);
  }

  // 📄 ID ile tek bir oyun getir
  getById(contentId: string): Observable<GameContentDto> {
    return this.http.get<GameContentDto>(`${this.baseUrl}/${contentId}`);
  }
}
