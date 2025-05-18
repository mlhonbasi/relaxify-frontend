import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MeditationListModel } from '../../../../models/meditation.model';
import { ContentService } from '../../../../core/services/ContentService';

@Component({
  selector: 'app-meditation-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meditation-list.component.html',
  styleUrls: ['./meditation-list.component.css']
})
export class MeditationListComponent implements OnInit {
  meditations: MeditationListModel[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.loadMeditations();
  }

  loadMeditations(): void {
    this.http.get<MeditationListModel[]>('https://localhost:44399/api/MeditationContent')
      .subscribe({
        next: data => this.meditations = data,
        error: err => console.error('Meditasyonlar yüklenemedi:', err)
      });
  }

  toggleFavorite(item: MeditationListModel, event: MouseEvent): void {
    event.stopPropagation(); // Kart tıklanmasını engelle

    this.contentService.toggleFavoriteMeditation(item.contentId).subscribe({
      next: res => {
        if (res.success) {
          item.isFavorite = res.isFavorite;
        }
      },
      error: err => console.error('Favori hatası:', err)
    });
  }

  goToDetails(id: string): void {
    this.router.navigate(['/meditation-details', id]);
  }
}
