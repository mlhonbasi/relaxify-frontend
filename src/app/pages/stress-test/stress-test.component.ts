import {Component, OnInit} from '@angular/core';
import {StressTestService} from '../../core/services/StressTestService';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
@Component({
  selector: 'app-stress-test',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './stress-test.component.html',
  styleUrl: './stress-test.component.css'
})
export class StressTestComponent implements OnInit {
  questions: any[] = [];
  selectedAnswers: number[] = [];

  constructor(private stressService: StressTestService) {}

  ngOnInit(): void {
    this.stressService.getQuestions().subscribe({
      next: (data) => {
        this.questions = data;
        this.selectedAnswers = new Array(data.length).fill(null);
        console.log('Sorular yüklendi:', data);
      },
      error: (err) => {
        console.error('Soru yüklenirken hata:', err);
      }
    });
  }
  totalScore: number = 0;
  stressLevel: string = '';

  calculateScore(): void {
    this.totalScore = 0;

    for (let i = 0; i < this.questions.length; i++) {
      const selected = this.selectedAnswers[i];
      const isReversed = this.questions[i]?.isReversed;

      if (selected !== null && selected !== undefined) {
        const score = isReversed ? 4 - selected : selected;
        this.totalScore += score;
      }
    }

    if (this.totalScore <= 13) {
      this.stressLevel = 'Düşük Stres 😊';
    } else if (this.totalScore <= 26) {
      this.stressLevel = 'Orta Düzey Stres 😐';
    } else {
      this.stressLevel = 'Yüksek Stres 😟';
    }
    this.stressService.submitResult(this.totalScore, this.stressLevel).subscribe({
      next: (res) => {
        console.log('Sonuç başarıyla kaydedildi:', res);
      },
      error: (err) => {
        console.error('Sonuç gönderilemedi:', err);
      }
    });
  }

}
