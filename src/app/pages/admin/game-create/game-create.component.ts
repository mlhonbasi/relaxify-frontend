import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameService } from '../../../core/services/GameService';
import { CreateGameContentRequest } from '../../../models/creategamecontentreq-model';
import { GameCategory } from '../../../models/game-list.model';
import { FileUploadService } from '../../../core/services/FileUploadService';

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

  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private gameService: GameService,
    private fileUploadService: FileUploadService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    if (!this.selectedFile) {
      alert('Lütfen bir görsel seçin');
      return;
    }
    this.isUploading = true;
    this.fileUploadService.uploadFile(this.selectedFile).subscribe({
      next: (response) => {
        const createRequest: CreateGameContentRequest = {
          contentRequest: {
            title: this.model.title,
            description: this.model.description,
            imagePath: response.filePath,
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
          error: () => {
            alert('❌ Oluşturma başarısız');
            this.isUploading = false;
          }
        });
      },
      error: () => {
        alert('❌ Görsel yükleme başarısız');
        this.isUploading = false;
      }
    });
  }

  protected readonly GameCategory = GameCategory;
}
