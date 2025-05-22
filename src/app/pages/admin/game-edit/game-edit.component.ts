import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GameCategory, GameContentDto} from '../../../models/game-list.model';
import {ActivatedRoute} from '@angular/router';
import {GameService} from '../../../core/services/GameService';
import {UpdateGameContentRequest} from '../../../models/updategamecontentreq';

@Component({
  selector: 'app-game-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-edit.component.html',
  styleUrls: ['./game-edit.component.css']
})
export class GameEditComponent implements OnInit {
  contentId!: string;
  model!: GameContentDto;
  categoryEnum = GameCategory;

  constructor(private route: ActivatedRoute, private gameService: GameService) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.gameService.getAdminById(this.contentId).subscribe({
      next: (data) => this.model = data,
      error: () => alert('İçerik bulunamadı.')
    });
  }

  onSubmit(): void {
    const request: UpdateGameContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      keyName: this.model.keyName,
      gameCategory: Number(this.model.category),
    };

    this.gameService.update(this.contentId, request).subscribe({
      next: () => alert('✅ Güncellendi'),
      error: () => alert('❌ Güncelleme başarısız')
    });
  }
}

