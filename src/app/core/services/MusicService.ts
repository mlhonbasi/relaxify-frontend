import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import{MusicContentDto} from '../../models/music-content-dto.model';
import{UpdateMusicContentRequest} from '../../models/updatemusiccontentreq-model';
import { CreateMusicContentRequest } from '../../models/createmusiccontentreq-model';

@Injectable({ providedIn: 'root' })
export class MusicService {
  private adminApi = 'https://localhost:44399/api/admin/musiccontents';

  constructor(private http: HttpClient) {}

  getById(contentId: string): Observable<MusicContentDto> {
    return this.http.get<MusicContentDto>(`${this.adminApi}/${contentId}`);
  }

  update(contentId: string, req: UpdateMusicContentRequest): Observable<void> {
    return this.http.put<void>(`${this.adminApi}/${contentId}`, req);
  }

  create(request: CreateMusicContentRequest): Observable<void> {
    return this.http.post<void>(this.adminApi, request);
  }
}
