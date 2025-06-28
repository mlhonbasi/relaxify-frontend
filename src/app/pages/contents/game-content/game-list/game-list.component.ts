import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../../../core/services/GameService';
import { GameContentDto } from '../../../../models/game-list.model';
import {ContentService} from '../../../../core/services/ContentService';
import {CommonModule} from '@angular/common';
import { API_CONFIG } from '../../../../core/config/api.config';

@Component({
  selector: 'app-game-list',
  templateUrl: './game-list.component.html',
  imports: [CommonModule],
  styleUrls: ['./game-list.component.css']
})
export class GameListComponent implements OnInit {
  games: GameContentDto[] = [];

  constructor(
    private gameService: GameService,
    private router: Router,
    private contentService: ContentService) {}

  ngOnInit(): void {
    this.gameService.getAllGames().subscribe({
      next: (data) => this.games = data,
      error: (err) => console.error('Oyunlar alınamadı:', err)
    });
  }

  goToDetails(id: string) {
    this.router.navigate(['/games', id]);
  }

  toggleFavorite(item: GameContentDto): void {
    this.contentService.toggleFavoriteGame(item.contentId)
      .subscribe({
        next: (res) => {
          if (res.success) {
            item.isFavorite = res.isFavorite;
          }
        },
        error: (err) => {
          console.error('Favori işlemi başarısız:', err);
        }
    });
  }

  protected readonly API_CONFIG = API_CONFIG;
}
