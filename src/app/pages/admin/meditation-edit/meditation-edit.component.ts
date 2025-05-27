import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MeditationCategory, MeditationContentDto} from '../../../models/meditation-content-dto.model';
import {ActivatedRoute} from '@angular/router';
import {MeditationService} from '../../../core/services/MeditationService';
import {UpdateMeditationContentRequest} from '../../../models/updatemeditationcontentreq-model';
import {FormsModule} from '@angular/forms';
import {MeditationStep} from '../../../models/meditation-detail.model';
import {FileUploadService} from '../../../core/services/FileUploadService';

@Component({
  selector: 'app-meditation-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meditation-edit.component.html',
  styleUrls: [
    './meditation-edit.component.css',
    '../admin-styles.css'
  ]
})
export class MeditationEditComponent implements OnInit {
  contentId!: string;
  model!: MeditationContentDto;
  categoryEnum: typeof MeditationCategory = MeditationCategory;
  steps: MeditationStep[] = [];
  selectedFile: File | null = null;
  isUploading = false;

  constructor(private route: ActivatedRoute, private meditationService: MeditationService, private fileUploadService: FileUploadService) {}

  ngOnInit(): void {

    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.meditationService.getById(this.contentId).subscribe({
      next: (data) => {
        this.model = {
          contentId: data.contentId,
          title: data.title,
          description: data.description,
          imagePath: data.imagePath,
          isActive: data.isActive,
          purpose : Number(data.purpose),
          steps: data.steps
        };
        console.log('Gelen veri:', data);

        try {
          const rawSteps = JSON.parse(data.steps || '[]');
          this.steps = rawSteps.map((s: any) => ({
            title: s.title ?? s.Title ?? '',
            description: s.description ?? s.Description ?? ''
          }));
        } catch {
          this.steps = [];
        }
      },
      error: () => alert('İçerik bulunamadı.')
    });
  }


  addStep(): void {
    this.steps.push({ title: '', description: '' });
  }

  removeStep(index: number): void {
    this.steps.splice(index, 1);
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
    console.log('Gönderilen model:', this.model);
    console.log('Gönderilen purpose tipi:', typeof this.model.purpose);

    const request: UpdateMeditationContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive,
        purpose: Number(this.model.purpose)
      },
      steps: JSON.stringify(this.steps)
    };

    this.meditationService.update(this.contentId, request).subscribe({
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

