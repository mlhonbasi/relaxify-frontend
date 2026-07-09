import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { RecommendationService } from '../../core/services/RecommendationService';
import {CommonModule} from '@angular/common';
import {API_CONFIG} from '../../core/config/api.config';
@Component({
  selector: 'app-recommendation-card',
  imports: [CommonModule],
  templateUrl: './recommendation-card.component.html',
  styleUrl: './recommendation-card.component.css'
})
export class RecommendationCardComponent implements OnInit {
  content: any = null;
  isVisible: boolean = true;

  @Output() closeNotification = new EventEmitter<void>();

  constructor(private recommendationService: RecommendationService) {}

  ngOnInit(): void {
    this.recommendationService.getRecommendedContent().subscribe({
      next: (res) => this.content = res,
      error: (err) => console.error('Öneri alınamadı', err)
    });
  }

  onClose(): void {
    this.isVisible = false;
    this.closeNotification.emit();
  }

  protected readonly API_CONFIG = API_CONFIG;
}
