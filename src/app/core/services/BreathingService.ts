import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import{BreathingDetailModel} from '../../models/breathing-detail.model';

@Injectable({
  providedIn: 'root'
})


export class BreathingService {
  constructor(private http: HttpClient) {}
  getById(contentId: string): Observable<BreathingDetailModel> {
    return this.http.get<BreathingDetailModel>(`https://localhost:44399/api/breathingcontent/${contentId}`);
  }
}

