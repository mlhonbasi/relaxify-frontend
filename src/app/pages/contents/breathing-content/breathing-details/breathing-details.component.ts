import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BreathingService } from '../../../../core/services/BreathingService';
import { ContentService } from '../../../../core/services/ContentService';
import { BreathingDetailModel } from '../../../../models/breathing-detail.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-breathing-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './breathing-details.component.html',
  styleUrls: ['./breathing-details.component.css']
})
export class BreathingDetailsComponent implements OnInit {
  breathingData!: BreathingDetailModel;
  contentId!: string;

  timer: any = null;
  isPaused = false;
  isStarted = false;

  currentCycle = 1;
  currentStepIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private breathingService: BreathingService,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.breathingService.getById(this.contentId).subscribe(data => {
      this.breathingData = data;
    });
  }

  startStep(): void {
    if (!this.isStarted) {
      this.isStarted = true;
      this.currentCycle = 1;
      this.currentStepIndex = 0;
    }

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

    this.timer = setInterval(() => {
      if (!this.isPaused) {
        elapsed += interval;
        const remaining = Math.max(0, step.duration - (elapsed / 1000));
        this.updateProgress(circle, remaining, step.duration);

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
    this.currentStepIndex++;

    if (this.currentStepIndex >= this.breathingData.steps.length) {
      this.currentCycle++;
      if (this.currentCycle > this.breathingData.stepCount) {
        this.sendLog();
        this.resetAnimation();
        alert('Egzersiz tamamlandı!');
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

    const pauseBtn = document.getElementById('pauseButton');
    if (pauseBtn) {
      pauseBtn.innerText = this.isPaused ? 'Devam Et' : 'Duraklat';
    }
  }

  resetAnimation(): void {
    clearInterval(this.timer);
    this.timer = null;
    this.currentStepIndex = 0;
    this.currentCycle = 1;
    this.isPaused = false;
    this.isStarted = false;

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

    if (stepTitle) stepTitle.innerText = '';
    if (stepDescription) stepDescription.innerText = '';
    if (cycleText) cycleText.innerText = `Döngü: 1 / ${this.breathingData.stepCount}`;
  }

  canReset(): boolean {
    return this.isStarted;
  }

  canPause(): boolean {
    return this.isStarted && this.timer !== null;
  }

  sendLog(): void {
    const singleCycleDuration = this.breathingData.steps.reduce((total, step) => total + step.duration, 0);
    const totalDuration = singleCycleDuration * this.breathingData.stepCount;

    this.contentService.logContentUsage({
      contentId: this.breathingData.contentId,
      category: 0,
      durationInSeconds: totalDuration
    }).subscribe({
      next: () => console.log(`Breathing log gönderildi: ${totalDuration}s`),
      error: err => console.error('Log gönderilemedi:', err)
    });
  }
}
