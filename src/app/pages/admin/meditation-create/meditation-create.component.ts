import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MeditationService } from '../../../core/services/MeditationService';
import { CreateMeditationContentRequest } from '../../../models/createmeditationcontentreq-model';
import { MeditationStep } from '../../../models/meditation-detail.model';
import { FileUploadService } from '../../../core/services/FileUploadService';
import {MeditationCategory} from '../../../models/meditation-content-dto.model';
import {MeditationPurpose} from '../../../models/meditation.model';

@Component({
  selector: 'app-meditation-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meditation-create.component.html',
  styleUrls: [
    './meditation-create.component.css',
    '../admin-styles.css'
  ]
})
export class MeditationCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true,
    purpose: MeditationCategory.Focus
  };

  steps: MeditationStep[] = [];
  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private meditationService: MeditationService,
    private fileUploadService: FileUploadService,
    private router: Router
  ) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  addStep(): void {
    this.steps.push({ title: '', description: '' });
  }

  removeStep(index: number): void {
    this.steps.splice(index, 1);
  }

  onSubmit(): void {
    if (!this.selectedFile) {
      alert('Lütfen bir görsel seçin');
      return;
    }

    this.isUploading = true;
    this.fileUploadService.uploadFile(this.selectedFile).subscribe({
      next: (response) => {
        const createRequest: CreateMeditationContentRequest = {
          contentRequest: {
            title: this.model.title,
            description: this.model.description,
            imagePath: response.filePath,
            isActive: this.model.isActive,
          },
          steps: JSON.stringify(this.steps),
          purpose : Number(this.model.purpose)
        };

        this.meditationService.create(createRequest).subscribe({
          next: () => {
            console.log("purpose create: " + createRequest.purpose);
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
}
