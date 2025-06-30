import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MeditationListModel, MeditationPurpose } from '../../../../models/meditation.model';
import { ContentService } from '../../../../core/services/ContentService';
import {FormsModule} from '@angular/forms';
import {API_CONFIG} from '../../../../core/config/api.config';
import {ChatWidgetComponent} from '../../../../custom-components/chat-widget/chat-widget.component';

@Component({
  selector: 'app-meditation-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ChatWidgetComponent],
  templateUrl: './meditation-list.component.html',
  styleUrls: ['./meditation-list.component.css']
})
export class MeditationListComponent implements OnInit {
  meditations: MeditationListModel[] = [];
  filteredMeditations: MeditationListModel[] = [];
  selectedPurpose : MeditationPurpose | null = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.loadMeditations();
    this.filterContents();
  }

  loadMeditations(): void {
    this.http.get<MeditationListModel[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.MEDITATION}`)
      .subscribe({
        next: data => {
          this.meditations = data;
          this.filterContents();
        },
        error: err => console.error('Meditasyonlar yüklenemedi:', err)
      });
  }
  onPurposeChange(value: MeditationPurpose | null): void {
    this.selectedPurpose = value;
    this.filterContents();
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
  filterContents(): void {
    if (this.selectedPurpose === null) {
      this.filteredMeditations = this.meditations;
    } else {
      this.filteredMeditations = this.meditations.filter(
        x => x.purpose === this.selectedPurpose
      );
    }
  }
  get meditationContextForChat() {
    return {
      selectedPurpose: this.selectedPurpose,
      meditations: this.filteredMeditations.map(m => ({
        title: m.title,
        description: m.description,
        duration: m.duration,
        purpose: m.purpose,
        isFavorite: m.isFavorite
      }))
    };
  }

  protected readonly API_CONFIG = API_CONFIG;
}
