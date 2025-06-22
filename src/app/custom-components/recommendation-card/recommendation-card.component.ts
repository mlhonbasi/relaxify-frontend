import { Component, OnInit } from '@angular/core';
import { RecommendationService } from '../../core/services/RecommendationService';
import {CommonModule} from '@angular/common';
@Component({
  selector: 'app-recommendation-card',
  imports: [CommonModule],
  templateUrl: './recommendation-card.component.html',
  styleUrl: './recommendation-card.component.css'
})
export class RecommendationCardComponent implements OnInit {
  content: any = null;

  constructor(private recommendationService: RecommendationService) {}

  ngOnInit(): void {
    this.recommendationService.getRecommendedContent().subscribe({
      next: (res) => this.content = res,
      error: (err) => console.error('Öneri alınamadı', err)
    });
  }
}
