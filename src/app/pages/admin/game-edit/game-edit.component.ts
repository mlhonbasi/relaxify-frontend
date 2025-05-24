import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {GameCategory, GameContentDto} from '../../../models/game-list.model';
import {ActivatedRoute} from '@angular/router';
import {GameService} from '../../../core/services/GameService';
import {UpdateGameContentRequest} from '../../../models/updategamecontentreq';
import { FileUploadService } from '../../../core/services/FileUploadService';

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
  selectedFile: File | null = null;
  isUploading = false;

  constructor(private route: ActivatedRoute, private gameService: GameService, private fileUploadService: FileUploadService) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.gameService.getAdminById(this.contentId).subscribe({
      next: (data) => this.model = data,
      error: () => alert('İçerik bulunamadı.')
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    if (this.selectedFile) {
      this.isUploading = true;
      this.fileUploadService.uploadFile(this.selectedFile).subscribe({
        next: (response) => {
          this.model.imagePath = response.filePath;
          this.finalizeSubmit();
        },
        error: () => {
          alert('❌ Görsel yükleme başarısız');
          this.isUploading = false;
        }
      });
    } else {
      this.finalizeSubmit();
    }
  }

  finalizeSubmit(): void {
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
      next: () => {
        alert('✅ Güncellendi');
        this.isUploading = false;
      },
      error: () => {
        alert('❌ Güncelleme başarısız');
        this.isUploading = false;
      }
    });
  }
}

