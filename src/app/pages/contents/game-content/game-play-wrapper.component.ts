import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GameService } from '../../../core/services/GameService';
import { GameContentDto } from '../../../models/game-list.model';
import { SandGameComponent } from './sand-game/sand-game.component'; // yol senin yapına göre
import { BubblePopComponent } from './bubble-pop/bubble-pop.component';
import {ZenGardenComponent} from './zen-garden/zen-garden.component';

// ileride diğer oyunlar da buraya eklenecek

@Component({
  selector: 'app-game-play-wrapper',
  standalone: true,
  imports: [CommonModule, SandGameComponent, BubblePopComponent, ZenGardenComponent],
  template: `
    <ng-container *ngIf="game">
      <app-sandgame *ngIf="game.title === 'Kum Simülasyonu'" [gameData]="game"></app-sandgame>
      <app-bubblepop *ngIf="game.title === 'Baloncuk Patlatma'" [gameData]="game"></app-bubblepop>
      <app-zengarden *ngIf="game.title === 'Zen Garden'" [gameData]="game"></app-zengarden>/
      <!-- İleride diğer oyunlar için şunlar eklenecek -->
      <!-- <app-balancegame *ngIf="game.title === 'Denge Oyunu'" [gameData]="game"></app-balancegame> -->
    </ng-container>
  `
})
export class GamePlayWrapperComponent implements OnInit {
  game: GameContentDto | null = null;

  constructor(
    private route: ActivatedRoute,
    private gameService: GameService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.gameService.getById(id).subscribe({
      next: (data) => {
        console.log('Game verisi alındı:', data);
        this.game = data;
      },
      error: (err) => console.error('Oyun verisi alınamadı:', err)
    });
  }
}
