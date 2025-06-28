import { AfterViewInit, Component, ElementRef, Input, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameContentDto } from '../../../../models/game-list.model';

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

  ngAfterViewInit() {
    console.log('BubblePop rendered!');

    this.resizeCanvas();
    // JS scriptini bir kere ekle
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
    window.stopBubbleGame();
    window.removeEventListener('resize', this.resizeCanvas.bind(this));
  }
}
