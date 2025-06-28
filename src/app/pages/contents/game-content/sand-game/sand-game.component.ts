import {
  Component,
  Input,
  AfterViewInit,
  OnDestroy,
  HostListener
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GameContentDto } from '../../../../models/game-list.model';
import { ContentService } from '../../../../core/services/ContentService';

@Component({
  selector: 'app-sandgame',
  standalone: true,
  templateUrl: './sand-game.component.html',
  styleUrls: ['./sand-game.component.css'],
  imports: [FormsModule]
})
export class SandGameComponent implements AfterViewInit, OnDestroy {
  @Input() gameData!: GameContentDto;

  selectedColor: string = '#ffcc00';
  startTime = 0;
  totalDuration = 0;

  constructor(private contentService: ContentService) {}

  ngAfterViewInit(): void {
    this.startTime = Date.now();

    // Script daha önce eklenmediyse yükle
    if (!document.getElementById('sandgame-script')) {
      const script = document.createElement('script');
      script.id = 'sandgame-script';
      script.src = 'assets/js/sand-game.js';
      script.async = false;
      document.body.appendChild(script);
    }

    document.addEventListener('visibilitychange', this.trackVisibilityTime);
    
    // Mobil için touch olaylarını engelle
    this.preventTouchScrolling();
    
    // Color picker ve save button için touch olayları
    this.setupTouchEvents();
  }

  ngOnDestroy(): void {
    console.log('🧹 SandGameComponent destroy oldu');
    this.logUsage();

    document.removeEventListener('visibilitychange', this.trackVisibilityTime);

    // Canvas temizliği
    document.querySelectorAll('canvas').forEach(c => c.remove());

    // Sketch temizliği
    if ((window as any).sketch) {
      (window as any).sketch.remove();
      delete (window as any).sketch;
    }

    // Script'i kaldırmak istersen (opsiyonel)
    const script = document.getElementById('sandgame-script');
    if (script) {
      script.remove();
    }
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    this.logUsage();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    // Mobil cihazlarda orientation değişikliği için
    setTimeout(() => {
      this.preventTouchScrolling();
      this.setupTouchEvents();
    }, 100);
  }

  private preventTouchScrolling(): void {
    const gameContainer = document.getElementById('game-container');
    if (gameContainer) {
      // Touch olaylarını engelle
      gameContainer.addEventListener('touchstart', (e) => {
        e.preventDefault();
      }, { passive: false });
      
      gameContainer.addEventListener('touchmove', (e) => {
        e.preventDefault();
      }, { passive: false });
      
      gameContainer.addEventListener('touchend', (e) => {
        e.preventDefault();
      }, { passive: false });
    }
  }

  private setupTouchEvents(): void {
    // Color picker için touch olayları
    const colorPicker = document.getElementById('colorPicker');
    if (colorPicker) {
      colorPicker.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        // Color picker'ı aç
        colorPicker.click();
      }, { passive: false });
      
      colorPicker.addEventListener('touchend', (e) => {
        e.stopPropagation();
      }, { passive: false });
    }

    // Save button için touch olayları
    const saveButton = document.getElementById('save-button');
    if (saveButton) {
      saveButton.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        this.saveCanvasImage();
      }, { passive: false });
      
      saveButton.addEventListener('touchend', (e) => {
        e.stopPropagation();
      }, { passive: false });
    }

    // Color picker panel için touch olayları
    const colorPickerPanel = document.getElementById('color-picker-panel');
    if (colorPickerPanel) {
      colorPickerPanel.addEventListener('touchstart', (e) => {
        e.stopPropagation();
      }, { passive: false });
      
      colorPickerPanel.addEventListener('touchmove', (e) => {
        e.stopPropagation();
      }, { passive: false });
      
      colorPickerPanel.addEventListener('touchend', (e) => {
        e.stopPropagation();
      }, { passive: false });
    }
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
      category: 3 as const,
      durationInSeconds: total
    };

    this.contentService.logContentUsage(logData).subscribe({
      next: () => console.log('✅ Log başarıyla gönderildi', logData),
      error: err => console.error('❌ Log gönderilemedi:', err)
    });
  }

  updateHueFromHex() {
    const hex = this.selectedColor.replace('#', '');
    const rgb = {
      r: parseInt(hex.substring(0, 2), 16),
      g: parseInt(hex.substring(2, 4), 16),
      b: parseInt(hex.substring(4, 6), 16)
    };
    const hue = this.rgbToHue(rgb.r, rgb.g, rgb.b);
    (window as any).sandHue = hue;
  }

  rgbToHue(r: number, g: number, b: number): number {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    if (max === min) h = 0;
    else if (max === r)
      h = (60 * ((g - b) / (max - min)) + 360) % 360;
    else if (max === g)
      h = (60 * ((b - r) / (max - min)) + 120) % 360;
    else
      h = (60 * ((r - g) / (max - min)) + 240) % 360;
    return h;
  }

  saveCanvasImage() {
    const p5SaveCanvas = (window as any).saveCanvas;
    if (typeof p5SaveCanvas === 'function') {
      const now = new Date();
      const filename = `kum_sanati_${now.toISOString().slice(0, 19).replace(/[:T]/g, '-')}`;
      p5SaveCanvas(filename, 'png');
    } else {
      console.warn('❗ saveCanvas fonksiyonu tanımlı değil');
    }
  }
}
