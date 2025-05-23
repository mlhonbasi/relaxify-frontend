import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MeditationContentDto} from '../../../models/meditation-content-dto.model';
import {ActivatedRoute} from '@angular/router';
import {MeditationService} from '../../../core/services/MeditationService';
import {UpdateMeditationContentRequest} from '../../../models/updatemeditationcontentreq-model';
import {FormsModule} from '@angular/forms';
import { MeditationStep } from '../../../models/meditation-detail.model';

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
  steps: MeditationStep[] = [];

  constructor(private route: ActivatedRoute, private meditationService: MeditationService) {}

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
          steps: data.steps
        };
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

  onSubmit(): void {
    const request: UpdateMeditationContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      steps: JSON.stringify(this.steps)
    };

    this.meditationService.update(this.contentId, request).subscribe({
      next: () => alert('✅ Güncellendi'),
      error: () => alert('❌ Güncelleme başarısız')
    });
  }
}

