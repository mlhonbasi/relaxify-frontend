import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {BreathingService} from '../../../core/services/BreathingService';
import{BreathingContentDto} from '../../../models/breathing-content-dto.model';
import{UpdateBreathingContentRequest} from '../../../models/updatebreathingcontentreq-model';

@Component({
  selector: 'app-breathing-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './breathing-edit.component.html',
  styleUrl: './breathing-edit.component.css'
})
export class BreathingEditComponent implements OnInit {
  contentId!: string;
  model!: BreathingContentDto;

  constructor(
    private route: ActivatedRoute,
    private breathingService: BreathingService
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.breathingService.getAdminById(this.contentId).subscribe({
      next: (data) => this.model = data,
      error: () => alert('İçerik bulunamadı.')
    });
  }

  onSubmit(): void {
    const updateRequest: UpdateBreathingContentRequest = {
      contentRequest: {
        title: this.model.title!,
        description: this.model.description!,
        imagePath: this.model.imagePath!,
        isActive: this.model.isActive!
      },
      stepCount: this.model.stepCount,
      duration: this.model.duration,
      steps: this.model.steps
    };

    this.breathingService.update(this.contentId, updateRequest).subscribe({
      next: () => alert('✅ Güncellendi'),
      error: () => alert('❌ Güncelleme başarısız')
    });
  }
}
