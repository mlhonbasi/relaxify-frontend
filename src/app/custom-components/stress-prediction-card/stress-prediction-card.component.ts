import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StressPredictionService } from '../../core/services/StressPredictionService';

@Component({
  standalone: true,
  selector: 'app-stress-prediction-card',
  imports: [CommonModule],
  templateUrl: './stress-prediction-card.component.html',
  styleUrls: ['./stress-prediction-card.component.css']
})
export class StressPredictionCardComponent implements OnInit {
  stressScore: number | null = null;
  message = '';
  isVisible: boolean = true;

  @Output() closeNotification = new EventEmitter<void>();

  constructor(private stressService: StressPredictionService) {}

  ngOnInit(): void {
    this.stressService.getPredictedStress().subscribe({
      next: (score) => {
        this.stressScore = score;
        this.message = this.getMessage(score);
      },
      error: () => {
        this.message = 'Tahmin alınamadı.';
      }
    });
  }

  getMessage(score: number): string {
    if (score < 4) return '🌿 Gayet rahatsın, bu ruh halini koru!';
    if (score < 7) return '💡 Bugün biraz dalgalı görünüyorsun.';
    return '⚠️ Stres seviyen yüksek, rahatlamayı ihmal etme!';
  }

  onClose(): void {
    this.isVisible = false;
    this.closeNotification.emit();
  }
}
