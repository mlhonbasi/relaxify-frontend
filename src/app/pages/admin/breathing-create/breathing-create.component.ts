import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BreathingService } from '../../../core/services/BreathingService';
import { CreateBreathingContentRequest } from '../../../models/createbreathingcontentreq-model';
import { FileUploadService } from '../../../core/services/FileUploadService';

interface BreathingStep {
  title: string;
  description: string;
  duration: number;
}

@Component({
  selector: 'app-breathing-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './breathing-create.component.html',
  styleUrls: [
    './breathing-create.component.css',
    '../admin-styles.css'
  ]
})
export class BreathingCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true
  };

  cycles: BreathingStep[][] = [];
  totalDuration: number = 0;
  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private breathingService: BreathingService,
    private fileUploadService: FileUploadService,
    private router: Router
  ) {}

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
    if (!this.selectedFile) {
      alert('Lütfen bir görsel seçin');
      return;
    }
    this.isUploading = true;
    this.fileUploadService.uploadFile(this.selectedFile).subscribe({
      next: (response) => {
        const flattenedSteps = this.cycles.flat();
        const createRequest: CreateBreathingContentRequest = {
          contentRequest: {
            title: this.model.title,
            description: this.model.description,
            imagePath: response.filePath,
            isActive: this.model.isActive
          },
          stepCount: flattenedSteps.length,
          duration: this.totalDuration,
          steps: JSON.stringify(flattenedSteps)
        };
        this.breathingService.create(createRequest).subscribe({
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
}
