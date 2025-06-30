import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GameService } from '../../../../core/services/GameService';
import { GameContentDto } from '../../../../models/game-list.model';
import {ContentService} from '../../../../core/services/ContentService';
import {CommonModule} from '@angular/common';
import { API_CONFIG } from '../../../../core/config/api.config';
import {ChatWidgetComponent} from '../../../../custom-components/chat-widget/chat-widget.component';

@Component({
  selector: 'app-game-list',
  templateUrl: './game-list.component.html',
  imports: [CommonModule, ChatWidgetComponent],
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
  get gameContextForChat() {
    return {
      games: this.games.map(g => ({
        title: g.title,
        description: g.description,
        isFavorite: g.isFavorite,
        keyName: g.keyName
      }))
    };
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
