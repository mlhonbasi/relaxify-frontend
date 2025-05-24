import { Component , OnInit} from '@angular/core';
import{CommonModule} from '@angular/common';
import{FormsModule} from '@angular/forms';
import {MusicContentDto, MusicCategory} from '../../../models/music-content-dto.model';
import {ActivatedRoute} from '@angular/router';
import {MusicService} from '../../../core/services/MusicService';
import {UpdateMusicContentRequest} from '../../../models/updatemusiccontentreq-model';
import { FileUploadService } from '../../../core/services/FileUploadService';

@Component({
  selector: 'app-music-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './music-edit.component.html',
  styleUrls: [
    './music-edit.component.css',
    '../admin-styles.css'
  ]
})
export class MusicEditComponent implements OnInit {
  contentId!: string;
  model!: MusicContentDto;
  categoryEnum = MusicCategory;
  selectedFile: File | null = null;
  isUploading = false;

  constructor(private route: ActivatedRoute, private musicService: MusicService, private fileUploadService: FileUploadService) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.musicService.getById(this.contentId).subscribe({
      next: (data) => this.model = data,
      error: () => alert('İçerik bulunamadı')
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
    const request: UpdateMusicContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      category: Number(this.model.category),
      filePath: this.model.filePath,
      duration: this.model.duration
    };

    this.musicService.update(this.contentId, request).subscribe({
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
