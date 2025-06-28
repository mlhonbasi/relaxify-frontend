import {
  AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild, HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameContentDto } from '../../../../models/game-list.model';
import { ContentService } from '../../../../core/services/ContentService';

declare global {
  interface Window {
    startZenGarden: (canvasId: string) => void;
    stopZenGarden: () => void;
  }
}

@Component({
  selector: 'app-zengarden',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bubble-pop-fullscreen">
      <div class="bubble-pop-header-overlay">
        <span class="bubble-pop-title">Zen Bahçesi</span>
        <button class="bubble-pop-close" (click)="kapat()">✕</button>
      </div>
      <canvas #gardenCanvas id="zen-canvas"></canvas>
    </div>
  `,
  styleUrls: ['./zen-garden.component.css'] // veya zen-garden.component.css
})
export class ZenGardenComponent implements AfterViewInit, OnDestroy {
  @Input() gameData!: GameContentDto;
  @ViewChild('gardenCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  startTime = 0;
  totalDuration = 0;

  constructor(private contentService: ContentService) {}

  kapat() {
    history.back();
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.startTime = Date.now();
      this.resizeCanvas();

      // JS dosyasını ekle
      if (!(window as any).zenGardenLoaded) {
        const script = document.createElement('script');
        script.src = 'assets/js/zen-garden.js';
        script.onload = () => {
          (window as any).zenGardenLoaded = true;
          window.startZenGarden('zen-canvas');
        };
        document.body.appendChild(script);
      } else {
        window.startZenGarden('zen-canvas');
      }

      window.addEventListener('resize', this.resizeCanvas.bind(this));
      document.addEventListener('visibilitychange', this.trackVisibilityTime);
    }, 0);
  }

  ngOnDestroy(): void {
    this.logUsage();
    window.stopZenGarden();
    window.removeEventListener('resize', this.resizeCanvas.bind(this));
    document.removeEventListener('visibilitychange', this.trackVisibilityTime);
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    this.logUsage();
  }

  trackVisibilityTime = () => {
    if (document.visibilityState === 'hidden') {
      const now = Date.now();
      this.totalDuration += Math.floor((now - this.startTime) / 1000);
      this.startTime = now;
    } else if (document.visibilityState === 'visible') {
      this.startTime = Date.now();
    }
  };

  private logUsage(): void {
    const now = Date.now();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    const total = this.totalDuration + elapsed;

    if (total < 2) return;

    const logData = {
      contentId: this.gameData.contentId,
      category: 3 as const, // Oyun kategorin farklıysa değiştir!
      durationInSeconds: total
    };

    this.contentService.logContentUsage(logData).subscribe({
      next: () => console.log('✅ ZenGarden log başarıyla gönderildi', logData),
      error: err => console.error('❌ ZenGarden log gönderilemedi:', err)
    });
  }

  resizeCanvas = () => {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const navbarHeight = 86;
    const width = window.innerWidth;
    const height = window.innerHeight - navbarHeight;
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }
}
