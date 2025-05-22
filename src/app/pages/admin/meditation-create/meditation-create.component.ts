import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MeditationService } from '../../../core/services/MeditationService';
import { CreateMeditationContentRequest } from '../../../models/createmeditationcontentreq-model';
import { MeditationStep } from '../../../models/meditation-detail.model';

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
    isActive: true
  };

  steps: MeditationStep[] = [];

  constructor(
    private meditationService: MeditationService,
    private router: Router
  ) {}

  addStep(): void {
    this.steps.push({ title: '', description: '' });
  }

  removeStep(index: number): void {
    this.steps.splice(index, 1);
  }

  onSubmit(): void {
    const createRequest: CreateMeditationContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      steps: JSON.stringify(this.steps)
    };

    this.meditationService.create(createRequest).subscribe({
      next: () => {
        alert('✅ Oluşturuldu');
        this.router.navigate(['/admin/contents']);
      },
      error: () => alert('❌ Oluşturma başarısız')
    });
  }
} 