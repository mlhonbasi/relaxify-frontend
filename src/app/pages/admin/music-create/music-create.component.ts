import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MusicService } from '../../../core/services/MusicService';
import { CreateMusicContentRequest } from '../../../models/createmusiccontentreq-model';

@Component({
  selector: 'app-music-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './music-create.component.html',
  styleUrls: [
    './music-create.component.css',
    '../admin-styles.css'
  ]
})
export class MusicCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true,
    category: 0,
    filePath: '',
    duration: 0
  };

  constructor(
    private musicService: MusicService,
    private router: Router
  ) {}

  onSubmit(): void {
    const createRequest: CreateMusicContentRequest = {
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

    this.musicService.create(createRequest).subscribe({
      next: () => {
        alert('✅ Oluşturuldu');
        this.router.navigate(['/admin/contents']);
      },
      error: () => alert('❌ Oluşturma başarısız')
    });
  }
}
