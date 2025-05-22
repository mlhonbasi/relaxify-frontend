import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameService } from '../../../core/services/GameService';
import { CreateGameContentRequest } from '../../../models/creategamecontentreq-model';
import { GameCategory } from '../../../models/game-list.model';

@Component({
  selector: 'app-game-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-create.component.html',
  styleUrls: [
    './game-create.component.css',
    '../admin-styles.css'
  ]
})
export class GameCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true,
    keyName: '',
    gameCategory: 0
  };

  categoryEnum = GameCategory;

  constructor(
    private gameService: GameService,
    private router: Router
  ) {}

  onSubmit(): void {
    const createRequest: CreateGameContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      keyName: this.model.keyName,
      gameCategory: Number(this.model.gameCategory)
    };

    this.gameService.create(createRequest).subscribe({
      next: () => {
        alert('✅ Oluşturuldu');
        this.router.navigate(['/admin/contents']);
      },
      error: () => alert('❌ Oluşturma başarısız')
    });
  }
} 