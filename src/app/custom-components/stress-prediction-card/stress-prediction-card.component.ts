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
      error: (err) => {
        // 422: kullanıcının henüz stres testi yok; backend açıklayıcı bir mesaj döner.
        this.message = err?.error?.message ?? 'Tahmin alınamadı.';
      }
    });
  }

  // Skor PSS-10 ölçeğinde (0–40); eşikler stres testindekiyle aynı: 0–13 düşük, 14–26 orta, 27–40 yüksek.
  getMessage(score: number): string {
    if (score <= 13) return '🌿 Gayet rahatsın, bu ruh halini koru!';
    if (score <= 26) return '💡 Bugün biraz dalgalı görünüyorsun.';
    return '⚠️ Stres seviyen yüksek, rahatlamayı ihmal etme!';
  }

  onClose(): void {
    this.isVisible = false;
    this.closeNotification.emit();
  }
}
