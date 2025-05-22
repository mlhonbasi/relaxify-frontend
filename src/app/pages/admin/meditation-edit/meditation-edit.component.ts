import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MeditationContentDto} from '../../../models/meditation-content-dto.model';
import {ActivatedRoute} from '@angular/router';
import {MeditationService} from '../../../core/services/MeditationService';
import {UpdateMeditationContentRequest} from '../../../models/updatemeditationcontentreq-model';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-meditation-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meditation-edit.component.html',
  styleUrls: ['./meditation-edit.component.css']
})
export class MeditationEditComponent implements OnInit {
  contentId!: string;
  model!: MeditationContentDto;

  constructor(private route: ActivatedRoute, private meditationService: MeditationService) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.meditationService.getById(this.contentId).subscribe({
      next: (data) => this.model = data,
      error: () => alert('İçerik bulunamadı.')
    });
  }

  onSubmit(): void {
    const request: UpdateMeditationContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      steps: this.model.steps
    };

    this.meditationService.update(this.contentId, request).subscribe({
      next: () => alert('✅ Güncellendi'),
      error: () => alert('❌ Güncelleme başarısız')
    });
  }
}

