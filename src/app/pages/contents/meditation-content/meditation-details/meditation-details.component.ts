import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MeditationDetailModel } from '../../../../models/meditation-detail.model';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../../core/services/ContentService';
import {ContentCategory} from '../../../../models/content-category.model';
import {FeedbackModalComponent} from '../../../../custom-components/feedback-modal/feedback-modal.component';
import {TtsService} from '../../../../core/services/TtsService';
import confetti from 'canvas-confetti';
import {API_CONFIG} from '../../../../core/config/api.config';
import {
  StepDurationChartComponent
} from '../../../../custom-components/step-duration-chart/step-duration-chart.component';
import {ChatWidgetComponent} from '../../../../custom-components/chat-widget/chat-widget.component';

@Component({
  selector: 'app-meditation-details',
  standalone: true,
  imports: [CommonModule, FeedbackModalComponent, StepDurationChartComponent, ChatWidgetComponent],
  templateUrl: './meditation-details.component.html',
  styleUrls: ['./meditation-details.component.css']
})
export class MeditationDetailsComponent implements OnInit, OnDestroy {
  meditation!: MeditationDetailModel;
  contentId!: string;
  ambientPlaying = false;
  startTime = 0;
  totalDuration = 0;

  showThankYouMessage = false;

  focusLossStart = 0;
  totalFocusLoss = 0;

  stepDurations: { stepIndex: number; durationInSeconds: number }[] = [];
  private stepStartTime: number = 0;

  currentStepIndex = 0;
  feedbackVisible = false;
  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private contentService: ContentService,
    private ttsService: TtsService,
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.loadMeditation();
    this.stepStartTime = Date.now(); // ilk adım başlangıç süresi
    this.startTime = new Date().getTime();
    console.log('Meditation steps:', this.meditation?.steps);
    console.log('Step durations:', this.stepDurations);

    document.addEventListener('visibilitychange', this.trackVisibilityTime);
  }

  ngOnDestroy(): void {
    this.recordStepDuration();
    this.logDuration(); // sayfa kapatılırken log gönder
    document.removeEventListener('visibilitychange', this.trackVisibilityTime);
  }

  recordStepDuration(): void {
    const now = Date.now();
    const duration = Math.round((now - this.stepStartTime) / 1000);

    const existing = this.stepDurations.find(d => d.stepIndex === this.currentStepIndex);
    if (existing) {
      existing.durationInSeconds += duration;
    } else {
      this.stepDurations.push({
        stepIndex: this.currentStepIndex,
        durationInSeconds: duration
      });
    }

    // ✅ Her zaman yeniden başlat
    this.stepStartTime = now;
  }


  loadMeditation(): void {
    this.http.get<MeditationDetailModel>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.MEDITATION}/${this.contentId}`)
      .subscribe({
        next: data => {
          this.meditation = data;
          console.log('🎯 Gelen adımlar:', data.steps);},
        error: err => console.error('Detay yüklenemedi:', err)
      });
  }

  goBack(): void {
    window.history.back(); // veya yönlendirme kullanmak istersen Router ile başka sayfaya
  }
  get totalSteps(): number {
    return this.meditation?.steps?.length || 0;
  }

  nextStep(): void {
    this.recordStepDuration();
    if (this.currentStepIndex < this.totalSteps - 1) {
      this.currentStepIndex++;
    }
    this.triggerStepAnimation();
    this.playStepAudio();
    this.showFeedbackModal();
  }

  prevStep(): void {
    this.recordStepDuration();
    if (this.currentStepIndex > 0) {
      this.currentStepIndex--;
    }
    this.triggerStepAnimation();
    this.playStepAudio();
  }
  get progressPercentage(): number {
    return (this.currentStepIndex + 1) / this.totalSteps * 100;
  }
  getBackgroundForPurpose(): string {
    switch (this.meditation?.purpose) {
      case 0: return 'url(assets/backgrounds/focus.jpg)';
      case 1: return 'url(assets/backgrounds/relax.jpg)';
      case 2: return 'url(assets/backgrounds/sleep.jpg)';
      case 3: return 'url(assets/backgrounds/compassion.jpg)';
      default: return 'url(assets/backgrounds/default.jpg)';
    }
  }

  playStepAudio(): void {
    const stepText = this.meditation.steps[this.currentStepIndex].description;

    this.ttsService.getSpeech(stepText).subscribe({
      next: blob => {
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audio.play().catch(err => console.error('Ses çalınamadı:', err));
      },
      error: err => {
        console.error('TTS API hatası:', err);
      }
    });
  }

  triggerStepAnimation(): void {
    const stepEl = document.querySelector('.step-card') as HTMLElement;
    if (stepEl) {
      stepEl.classList.remove('fade-step');
      void stepEl.offsetWidth; // DOM'u yeniden işleme zorlar
      stepEl.classList.add('fade-step');
    }
  }
  get meditationDetailContextForChat() {
    if (!this.meditation) return null;
    return {
      title: this.meditation.title,
      description: this.meditation.description,
      duration: this.meditation.duration,
      purpose: this.meditation.purpose,
      steps: this.meditation.steps
    };
  }

  toggleAmbientSound() {
    const audio = document.querySelector('audio') as HTMLAudioElement;
    if (!audio) return;

    if (this.ambientPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    this.ambientPlaying = !this.ambientPlaying;
  }
  get isMeditationFinished(): boolean {
    return this.meditation?.steps?.length > 0 &&
      this.stepDurations.length === this.meditation.steps.length;
  }

  trackVisibilityTime = () => {
    const now = new Date().getTime();

    if (document.visibilityState === 'hidden') {
      this.totalDuration += Math.floor((now - this.startTime) / 1000);
      this.focusLossStart = now;
      this.startTime = now; // süre hesaplamasına devam
    } else if (document.visibilityState === 'visible') {
      this.startTime = now;

      if (this.focusLossStart > 0) {
        const lost = Math.floor((now - this.focusLossStart) / 1000);
        this.totalFocusLoss += lost;
        console.log(`Odak kaybı süresi: ${lost}s`);
        this.focusLossStart = 0;
      }
    }
  }


  // trackVisibilityTime = () => {
  //   if (document.visibilityState === 'hidden') {
  //     const now = new Date().getTime();
  //     this.totalDuration += Math.floor((now - this.startTime) / 1000);
  //     this.startTime = now;
  //   } else if (document.visibilityState === 'visible') {
  //     this.startTime = new Date().getTime(); // aktif sekmeye dönünce yeniden başlat
  //   }
  // }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    this.logDuration(); // sekme kapanmadan önce logla
  }
  showFeedbackModal(): void {
    if (this.currentStepIndex === this.totalSteps - 1 && !this.feedbackVisible) {
      this.feedbackVisible = true;
    }
  }
  private calculateTotalDuration(): number {
    const now = new Date().getTime();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    return this.totalDuration + elapsed;
  }
  onFeedbackSubmit(feedback: 'relaxed' | 'neutral' | 'stressed'): void {
    const feedbackMap = {
      relaxed: 0,
      neutral: 1,
      stressed: 2
    };

    const feedbackValue = feedbackMap[feedback];
    const total = this.calculateTotalDuration();

    this.contentService.uploadFeedback({
      contentId: this.contentId,
      duration: total,
      category: ContentCategory.Meditation, // Meditasyon
      feedback: feedbackValue
    }).subscribe({
      next: () => {
        console.log('Feedback gönderildi:', feedback);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        this.showThankYouMessage = true;
        setTimeout(() => {
          this.showThankYouMessage = false;
        }, 5000);
      },
      error: err => console.error('Feedback hatası:', err)
    });

    this.showThankYouMessage = true;
    this.recordStepDuration();
  }
  private logDuration(): void {
    const now = new Date().getTime();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    const total = this.totalDuration + elapsed;

    if (total < 2) return; // çok kısa logları atlama

    const lossRate = this.totalFocusLoss / total;

    this.contentService.logContentUsage({
      contentId: this.contentId,
      category: 2,
      durationInSeconds: total,
      focusLossInSeconds: this.totalFocusLoss,
      focusLossRate: parseFloat(lossRate.toFixed(2)) // opsiyonel
    }).subscribe({
      next: () => console.log(`Meditation log kaydedildi: ${total}s`),
      error: err => console.error('Log gönderilemedi:', err)
    });
    if (this.stepDurations.length > 0) {
      this.contentService.logMeditationSteps({
        contentId: this.contentId,
        stepDurations: this.stepDurations
      }).subscribe({
        next: () => console.log('✅ Adım süreleri loglandı'),
        error: err => console.error('❌ Adım log hatası:', err)
      });
    }

  }
}
