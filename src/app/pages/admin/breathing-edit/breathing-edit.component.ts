import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {BreathingService} from '../../../core/services/BreathingService';
import{BreathingContentDto} from '../../../models/breathing-content-dto.model';
import{UpdateBreathingContentRequest} from '../../../models/updatebreathingcontentreq-model';
import { FileUploadService } from '../../../core/services/FileUploadService';
import {BreathingStep} from '../../../models/breathing-step.model';

@Component({
  selector: 'app-breathing-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './breathing-edit.component.html',
  styleUrls: [
    './breathing-edit.component.css',
    '../admin-styles.css'
  ]
})
export class BreathingEditComponent implements OnInit {
  contentId!: string;
  model!: BreathingContentDto;
  cycles: BreathingStep[][] = [];
  totalDuration: number = 0;
  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private route: ActivatedRoute,
    private breathingService: BreathingService,
    private fileUploadService: FileUploadService
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.breathingService.getAdminById(this.contentId).subscribe({
      next: (data: any) => {
        console.log('Gelen veri:', data);
        this.model = {
          contentId: data.contentId ?? data.ContentId ?? data.id,
          title: data.title ?? data.Title ?? '',
          description: data.description ?? data.Description ?? '',
          imagePath: data.imagePath ?? data.ImagePath ?? '',
          isActive: data.isActive ?? data.IsActive ?? false,
          stepCount: data.stepCount ?? data.StepCount ?? 0,
          duration: data.duration ?? data.Duration ?? 0,
          steps: data.steps
        };
        console.log('Model steps:', this.model.steps);
        try {
          // Eğer steps zaten bir string ise, parse et
          const stepsData = typeof this.model.steps === 'string' ? JSON.parse(this.model.steps) : this.model.steps;
          console.log('Parsed steps data:', stepsData);

          if (Array.isArray(stepsData[0])) {
            // Doğru format (dizi dizisi)
            this.cycles = stepsData.map((cycle: any[]) =>
              cycle.map((step: any) => ({
                title: step.title ?? step.Title ?? '',
                description: step.description ?? step.Description ?? '',
                duration: step.duration ?? step.Duration ?? 0
              }))
            );
          } else {
            // Düz dizi, stepCount kadar döngü oluştur
            this.cycles = Array(this.model.stepCount).fill(0).map(() =>
              stepsData.map((step: any) => ({
                title: step.title ?? step.Title ?? '',
                description: step.description ?? step.Description ?? '',
                duration: step.duration ?? step.Duration ?? 0
              }))
            );
          }
          console.log('Final cycles:', this.cycles);
        } catch (error) {
          console.error('Steps parsing error:', error);
          this.cycles = [];
        }
        this.calculateTotalDuration();
      },
      error: (error) => {
        console.error('API Error:', error);
        alert('İçerik bulunamadı.');
      }
    });
  }

  addCycle(): void {
    const newCycle: BreathingStep[] = [
      { title: 'Nefes Al', description: '', duration: 0 },
      { title: 'Nefes Tut', description: '', duration: 0 },
      { title: 'Nefes Ver', description: '', duration: 0 }
    ];
    this.cycles.push(newCycle);
    this.calculateTotalDuration();
  }

  removeCycle(index: number): void {
    this.cycles.splice(index, 1);
    this.calculateTotalDuration();
  }

  calculateTotalDuration(): void {
    this.totalDuration = this.cycles.reduce((total, cycle) => {
      return total + cycle.reduce((cycleTotal, step) => cycleTotal + step.duration, 0);
    }, 0);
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
    const flattenedSteps = this.cycles.flat();
    const updateRequest: UpdateBreathingContentRequest = {
      contentRequest: {
        title: this.model.title!,
        description: this.model.description!,
        imagePath: this.model.imagePath!,
        isActive: this.model.isActive!
      },
      stepCount: this.cycles.length,
      duration: this.totalDuration,
      steps: JSON.stringify(flattenedSteps)
    };
    console.log('Gönderilecek request:', updateRequest);

    this.breathingService.update(this.contentId, updateRequest).subscribe({
      next: () => {
        alert('✅ Güncellendi');
        this.isUploading = false;
      },
      error: (error) => {
        console.error('Update Error:', error);
        alert('❌ Güncelleme başarısız');
        this.isUploading = false;
      }
    });
  }
}
