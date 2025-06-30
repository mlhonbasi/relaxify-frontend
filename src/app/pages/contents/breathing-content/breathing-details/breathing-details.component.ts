import {
  Component,
  OnInit,
  AfterViewChecked,
  ViewChild,
  ElementRef
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BreathingService } from '../../../../core/services/BreathingService';
import { ContentService } from '../../../../core/services/ContentService';
import { BreathingDetailModel } from '../../../../models/breathing-detail.model';
import { CommonModule } from '@angular/common';
import { Chart } from 'chart.js/auto';
import { ChangeDetectorRef } from '@angular/core';
import {ChatWidgetComponent} from '../../../../custom-components/chat-widget/chat-widget.component';


@Component({
  selector: 'app-breathing-details',
  standalone: true,
  imports: [CommonModule, ChatWidgetComponent],
  templateUrl: './breathing-details.component.html',
  styleUrls: ['./breathing-details.component.css']
})
export class BreathingDetailsComponent implements OnInit, AfterViewChecked {
  @ViewChild('stepChart') stepChartRef!: ElementRef<HTMLCanvasElement>;

  breathingData!: BreathingDetailModel;
  contentId!: string;

  timer: any = null;
  isPaused = false;
  isStarted = false;
  wasPausedDuringStep: boolean = false;


  currentCycle = 1;
  currentStepIndex = 0;

  stepDurations: number[] = [];
  stepStartTime: number = 0;

  chartDrawn = false;
  chartInstance: Chart | null = null;

  isExerciseCompleted = false;

  constructor(
    private route: ActivatedRoute,
    private breathingService: BreathingService,
    private contentService: ContentService,
    private cdr : ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.breathingService.getById(this.contentId).subscribe(data => {
      this.breathingData = data;
    });
  }

  ngAfterViewChecked(): void {
    const expectedTotalSteps = this.breathingData?.steps?.length * this.breathingData?.stepCount;

    console.log('✅ ViewChecked çalıştı');
    console.log('breathingData:', this.breathingData);
    console.log('stepDurations:', this.stepDurations.length, '/', expectedTotalSteps);
    console.log('stepChartRef:', !!this.stepChartRef?.nativeElement);

    if (
      this.breathingData &&
      this.stepDurations.length === expectedTotalSteps &&
      this.stepChartRef?.nativeElement &&
      !this.chartDrawn
    ) {
      console.log('🎯 drawStepAnalysisChart() çağrıldı');
      this.drawStepAnalysisChart();
      this.chartDrawn = true;
    }
  }

  startStep(): void {
    if (!this.isStarted) {
      this.isExerciseCompleted = false;

      if (this.chartInstance) {
        this.chartInstance.destroy();
        this.chartInstance = null;
      }
      this.isStarted = true;
      this.currentCycle = 1;
      this.currentStepIndex = 0;

    }
    this.stepStartTime = Date.now();
    this.wasPausedDuringStep = false;
    const step = this.breathingData.steps[this.currentStepIndex];
    if (!step) return;

    const circle = document.getElementById('circle');
    const stepTitle = document.getElementById('step-title');
    const stepDescription = document.getElementById('step-description');

    if (stepTitle) stepTitle.innerText = step.title;
    if (stepDescription) stepDescription.innerText = step.description;

    this.animateStep(step, circle!);
  }

  animateStep(step: any, circle: HTMLElement): void {
    switch (step.title.toLowerCase()) {
      case 'nefes al':
        circle.style.transform = 'scale(1.2)';
        circle.style.background = 'rgba(34, 197, 94, 0.7)';
        break;
      case 'tut':
        circle.style.transform = 'scale(1.2)';
        circle.style.background = 'rgba(37, 99, 235, 0.7)';
        break;
      case 'nefes ver':
        circle.style.transform = 'scale(1)';
        circle.style.background = 'rgba(239, 68, 68, 0.7)';
        break;
      default:
        circle.style.transform = 'scale(1)';
        circle.style.background = 'rgba(251, 191, 36, 0.7)';
    }

    let elapsed = 0;
    const interval = 100;
    const totalMs = step.duration * 1000;

    const timerEl = document.getElementById('step-timer');

    this.timer = setInterval(() => {
      if (!this.isPaused) {
        elapsed += interval;
        const remaining = Math.max(0, step.duration - elapsed / 1000);
        this.updateProgress(circle, remaining, step.duration);

        if (timerEl) {
          timerEl.textContent = `${Math.ceil(remaining)}`;
        }

        if (remaining <= 0) {
          clearInterval(this.timer);
          this.nextStep();
        }
      }
    }, interval);
  }

  updateProgress(circle: HTMLElement, remaining: number, total: number): void {
    const progress = ((total - remaining) / total) * 360;
    circle.style.background = `conic-gradient(#fbbf24 ${progress}deg, #334155 0deg)`;
  }

  nextStep(): void {
    const step = this.breathingData.steps[this.currentStepIndex];

    let durationInSeconds: number;
    if (this.wasPausedDuringStep) {
      durationInSeconds = (Date.now() - this.stepStartTime) / 1000; // gerçek süre
    } else {
      durationInSeconds = step.duration; // planlanan süre
    }

    this.stepDurations.push(durationInSeconds);

    this.currentStepIndex++;

    if (this.currentStepIndex >= this.breathingData.steps.length) {
      this.currentCycle++;
      if (this.currentCycle > this.breathingData.stepCount) {
        this.sendLog();

        setTimeout(() => {
          this.isExerciseCompleted = true;
          this.chartDrawn = false;
          this.cdr.detectChanges();

          setTimeout(() => {
            this.drawStepAnalysisChart();
            alert('Egzersiz tamamlandı!');
            this.resetAnimation();
          }, 0);
        }, 0);

        return;
      }

      this.currentStepIndex = 0;
      const cycleText = document.getElementById('current-cycle');
      if (cycleText) {
        cycleText.innerText = `Döngü: ${this.currentCycle} / ${this.breathingData.stepCount}`;
      }
    }

    this.startStep();
  }



  pause(): void {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.wasPausedDuringStep = true; // ✅ sadece duraklatıldığında işaretle
    }
    const pauseBtn = document.getElementById('pauseButton');
    if (pauseBtn) {
      pauseBtn.innerText = this.isPaused ? 'Devam Et' : 'Duraklat';
    }
  }

  resetAnimation(): void {
    clearInterval(this.timer);
    this.stepDurations = [];
    this.timer = null;
    this.currentStepIndex = 0;
    this.currentCycle = 1;
    this.isPaused = false;
    this.isStarted = false;
    this.chartDrawn = false;

    const pauseBtn = document.getElementById('pauseButton');
    if (pauseBtn) pauseBtn.innerText = 'Duraklat';

    const circle = document.getElementById('circle');
    if (circle) {
      circle.style.background = 'rgba(251, 191, 36, 0.7)';
      circle.style.transform = 'scale(1)';
    }

    const stepTitle = document.getElementById('step-title');
    const stepDescription = document.getElementById('step-description');
    const cycleText = document.getElementById('current-cycle');
    const timerEl = document.getElementById('step-timer');

    if (stepTitle) stepTitle.innerText = '';
    if (stepDescription) stepDescription.innerText = '';
    if (cycleText) cycleText.innerText = `Döngü: 1 / ${this.breathingData.stepCount}`;
    if (timerEl) timerEl.textContent = '';


  }

  canReset(): boolean {
    return this.isStarted;
  }

  canPause(): boolean {
    return this.isStarted && this.timer !== null;
  }

  sendLog(): void {
    const singleCycleDuration = this.breathingData.steps.reduce(
      (total, step) => total + step.duration,
      0
    );
    const totalDuration = singleCycleDuration * this.breathingData.stepCount;

    this.contentService
      .logContentUsage({
        contentId: this.breathingData.contentId,
        category: 0,
        durationInSeconds: totalDuration
      })
      .subscribe({
        next: () => console.log(`Breathing log gönderildi: ${totalDuration}s`),
        error: err => console.error('Log gönderilemedi:', err)
      });
  }
  get breathingDetailContextForChat() {
    if (!this.breathingData) return null;

    return {
      title: this.breathingData.title,
      description: this.breathingData.description,
      stepCount: this.breathingData.stepCount,
      steps: this.breathingData.steps.map(s => ({
        title: s.title,
        description: s.description,
        duration: s.duration
      })),
      completedDurations: this.stepDurations
    };
  }

  drawStepAnalysisChart(): void {
    const canvas = this.stepChartRef?.nativeElement;
    console.log('🟡 Canvas referansı geldi mi:', !!canvas);
    if (!canvas) {
      console.error('Canvas DOM erişimi başarısız.');
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      console.error('Canvas context alınamadı.');
      return;
    }
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
    const labels = this.breathingData.steps.map(s => s.title);
    const planned = this.breathingData.steps.map(s => s.duration);
    const actual = this.stepDurations;

    this.chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Planlanan Süre (sn)',
            data: planned,
            backgroundColor: 'rgba(99, 102, 241, 0.6)',
            borderColor: 'rgba(99, 102, 241, 1)',
            borderWidth: 2,
            borderRadius: 6,
            barThickness: 30
          },
          {
            label: 'Gerçek Süre (sn)',
            data: actual,
            backgroundColor: 'rgba(34, 197, 94, 0.6)',
            borderColor: 'rgba(34, 197, 94, 1)',
            borderWidth: 2,
            borderRadius: 6,
            barThickness: 30
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(30, 41, 59, 0.9)',
            titleColor: '#fbbf24',
            bodyColor: '#e2e8f0',
            borderColor: '#fbbf24',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: ${context.raw} saniye`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: '#e2e8f0',
              font: {
                size: 12
              },
              callback: function(value) {
                return value + ' sn';
              }
            },
            title: {
              display: true,
              text: 'Süre (saniye)',
              color: '#fbbf24',
              font: {
                size: 14,
                weight: 'bold'
              },
              padding: { top: 10, bottom: 10 }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#e2e8f0',
              font: {
                size: 12
              }
            }
          }
        }
      }
    });
  }
}
