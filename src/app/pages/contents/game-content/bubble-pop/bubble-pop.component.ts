import { AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameContentDto } from '../../../../models/game-list.model';
import {ContentService} from '../../../../core/services/ContentService';

declare global {
  interface Window {
    startBubbleGame: (canvasId: string) => void;
    stopBubbleGame: () => void;
  }
}

@Component({
  selector: 'app-bubblepop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bubble-pop.component.html',
  styleUrls: ['./bubble-pop.component.css']
})
export class BubblePopComponent implements AfterViewInit, OnDestroy {
  @Input() gameData!: GameContentDto;
  @ViewChild('bubbleCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  kapat() {
    history.back();
  }

  startTime = 0;
  totalDuration = 0;

  constructor(private contentService : ContentService) {}

  ngAfterViewInit() {
    setTimeout(() => {
      this.startTime = Date.now();
      this.resizeCanvas();

      // Scripti bir kere ekle
      if (!(window as any).bubbleGameLoaded) {
        const script = document.createElement('script');
        script.src = 'assets/js/bubble-game.js';
        script.onload = () => {
          (window as any).bubbleGameLoaded = true;
          window.startBubbleGame('bubble-canvas');
        };
        document.body.appendChild(script);
      } else {
        window.startBubbleGame('bubble-canvas');
      }

      window.addEventListener('resize', this.resizeCanvas.bind(this));
      document.addEventListener('visibilitychange', this.trackVisibilityTime);
    }, 0);
  }

  resizeCanvas = () => {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;
    const navbarHeight = 86; // Sabit olarak 86
    const width = window.innerWidth;
    const height = window.innerHeight - navbarHeight;
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
  }


  ngOnDestroy() {
    this.logUsage();
    window.stopBubbleGame();
    window.removeEventListener('resize', this.resizeCanvas.bind(this));
    document.removeEventListener('visibilitychange', this.trackVisibilityTime);
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    this.logUsage();
  }
  // 🟡 Ekran görünürlüğüyle zaman takip sistemi:
  trackVisibilityTime = () => {
    if (document.visibilityState === 'hidden') {
      const now = Date.now();
      this.totalDuration += Math.floor((now - this.startTime) / 1000);
      this.startTime = now;
    } else if (document.visibilityState === 'visible') {
      this.startTime = Date.now();
    }
  };

  // 🟡 Log gönderimi
  private logUsage(): void {
    const now = Date.now();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    const total = this.totalDuration + elapsed;

    if (total < 2) return;

    const logData = {
      contentId: this.gameData.contentId,
      category: 3 as const, // Oyun kategorisi, backendde farklıysa değiştir
      durationInSeconds: total
    };

    this.contentService.logContentUsage(logData).subscribe({
      next: () => console.log('✅ Bubble log başarıyla gönderildi', logData),
      error: err => console.error('❌ Bubble log gönderilemedi:', err)
    });
  }

}
