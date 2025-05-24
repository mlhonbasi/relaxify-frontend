import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MusicService } from '../../../core/services/MusicService';
import { CreateMusicContentRequest } from '../../../models/createmusiccontentreq-model';
import { FileUploadService } from '../../../core/services/FileUploadService';
import {MusicCategory} from '../../../models/music-content-dto.model';

@Component({
  selector: 'app-music-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './music-create.component.html',
  styleUrls: [
    './music-create.component.css',
    '../admin-styles.css'
  ]
})
export class MusicCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true,
    category: 0,
    filePath: '',
    duration: 0
  };

  selectedImageFile: File | null = null;
  selectedAudioFile: File | null = null;
  isUploadingImage = false;
  isUploadingAudio = false;

  constructor(
    private musicService: MusicService,
    private fileUploadService: FileUploadService,
    private router: Router
  ) {}

  onImageFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedImageFile = input.files[0];
    }
  }

  onAudioFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedAudioFile = input.files[0];
    }
  }

  onSubmit(): void {
    if (!this.selectedImageFile) {
      alert('Lütfen bir görsel seçin');
      return;
    }
    if (!this.selectedAudioFile) {
      alert('Lütfen bir müzik dosyası seçin');
      return;
    }
    this.isUploadingImage = true;
    this.isUploadingAudio = true;
    this.fileUploadService.uploadFile(this.selectedImageFile).subscribe({
      next: (imageResponse) => {
        this.fileUploadService.uploadAudioFile(this.selectedAudioFile!).subscribe({
          next: (audioResponse) => {
            const createRequest: CreateMusicContentRequest = {
              contentRequest: {
                title: this.model.title,
                description: this.model.description,
                imagePath: imageResponse.filePath,
                isActive: this.model.isActive
              },
              category: Number(this.model.category),
              filePath: audioResponse.filePath,
              duration: this.model.duration
            };
            this.musicService.create(createRequest).subscribe({
              next: () => {
                alert('✅ Oluşturuldu');
                this.router.navigate(['/admin/contents']);
              },
              error: () => {
                alert('❌ Oluşturma başarısız');
                this.isUploadingImage = false;
                this.isUploadingAudio = false;
              }
            });
          },
          error: () => {
            alert('❌ Müzik dosyası yükleme başarısız');
            this.isUploadingImage = false;
            this.isUploadingAudio = false;
          }
        });
      },
      error: () => {
        alert('❌ Görsel yükleme başarısız');
        this.isUploadingImage = false;
        this.isUploadingAudio = false;
      }
    });
  }

  protected readonly categoryEnum = MusicCategory;
}
