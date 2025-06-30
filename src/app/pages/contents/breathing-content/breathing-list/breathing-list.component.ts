import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BreathingModel } from '../../../../models/breathing.model';
import { CommonModule } from '@angular/common';
import {ContentService} from '../../../../core/services/ContentService';
import {Router} from '@angular/router';
import{API_CONFIG} from '../../../../core/config/api.config';
import {ChatWidgetComponent} from '../../../../custom-components/chat-widget/chat-widget.component';

@Component({
  selector: 'app-breathing-list',
  standalone: true,
  imports: [CommonModule, ChatWidgetComponent],
  templateUrl: './breathing-list.component.html',
  styleUrls: ['./breathing-list.component.css']
})
export class BreathingListComponent implements OnInit {
  contents: BreathingModel[] = [];

  constructor(
    private http: HttpClient,
    private contentService: ContentService,
    private router: Router) {}

  ngOnInit(): void {
    this.http.get<BreathingModel[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.BREATHING}`)
      .subscribe(data => this.contents = data);
  }
  toggleFavorite(item: BreathingModel): void {
    this.contentService.toggleFavoriteBreathing(item.contentId)
      .subscribe({
        next: (res) => {
          if (res.success) {
            item.isFavorite = res.isFavorite;
          }
        },
        error: (err) => {
          console.error('Favori işlemi başarısız:', err);
        }
      });
  }
  goToDetails(id: string): void {
    this.router.navigate(['/breathing-details', id]);
  }
  get breathingContextForChat() {
    return {
      contents: this.contents.map(c => ({
        title: c.title,
        description: c.description,
        stepCount: c.stepCount,
        durationInSeconds: c.durationInSeconds,
        isFavorite: c.isFavorite
      }))
    };
  }

}
