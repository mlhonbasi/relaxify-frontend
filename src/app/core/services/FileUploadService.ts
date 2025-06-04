import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from '../config/api.config';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {
  constructor(private http: HttpClient) {}

  uploadFile(file: File): Observable<{ filePath: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<{ filePath: string }>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.UPLOAD.IMAGE}`, formData);
  }

  uploadAudioFile(file: File): Observable<{ filePath: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ filePath: string }>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.UPLOAD.AUDIO}`, formData);
  }
} 