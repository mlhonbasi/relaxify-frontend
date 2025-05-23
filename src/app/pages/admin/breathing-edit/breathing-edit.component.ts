import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {BreathingService} from '../../../core/services/BreathingService';
import{BreathingContentDto} from '../../../models/breathing-content-dto.model';
import{UpdateBreathingContentRequest} from '../../../models/updatebreathingcontentreq-model';

interface BreathingStep {
  title: string;
  description: string;
  duration: number;
}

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

  constructor(
    private route: ActivatedRoute,
    private breathingService: BreathingService
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.breathingService.getAdminById(this.contentId).subscribe({
      next: (data: any) => {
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
        try {
          const rawCycles = JSON.parse(this.model.steps || '[]');
          if (Array.isArray(rawCycles[0])) {
            // Doğru format (dizi dizisi)
            this.cycles = rawCycles.map((cycle: any[]) =>
              cycle.map((step: any) => ({
                title: step.title ?? step.Title ?? '',
                description: step.description ?? step.Description ?? '',
                duration: step.duration ?? step.Duration ?? 0
              }))
            );
          } else {
            // Düz dizi, stepCount kadar döngü oluştur
            this.cycles = Array(this.model.stepCount).fill(0).map(() =>
              rawCycles.map((step: any) => ({
                title: step.title ?? step.Title ?? '',
                description: step.description ?? step.Description ?? '',
                duration: step.duration ?? step.Duration ?? 0
              }))
            );
          }
        } catch {
          this.cycles = [];
        }
        this.calculateTotalDuration();
      },
      error: () => alert('İçerik bulunamadı.')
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

  onSubmit(): void {
    const updateRequest: UpdateBreathingContentRequest = {
      contentRequest: {
        title: this.model.title!,
        description: this.model.description!,
        imagePath: this.model.imagePath!,
        isActive: this.model.isActive!
      },
      stepCount: this.cycles.length,
      duration: this.totalDuration,
      steps: JSON.stringify(this.cycles)
    };

    this.breathingService.update(this.contentId, updateRequest).subscribe({
      next: () => alert('✅ Güncellendi'),
      error: () => alert('❌ Güncelleme başarısız')
    });
  }
}
