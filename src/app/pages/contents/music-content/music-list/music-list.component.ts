import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicListModel } from '../../../../models/music.model';
import { ContentService } from '../../../../core/services/ContentService';

@Component({
  selector: 'app-music-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './music-list.component.html',
  styleUrls: ['./music-list.component.css']
})
export class MusicListComponent implements OnInit {
  musics: MusicListModel[] = [];
  showOnlyFavorites = false;

  audioElements: Record<string, HTMLAudioElement> = {};
  playStartTime: Record<string, number> = {};
  totalDurations: Record<string, number> = {};

  constructor(
    private http: HttpClient,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.loadMusic();
  }

  loadMusic(): void {
    this.http.get<MusicListModel[]>('https://localhost:44399/api/musiccontent')
      .subscribe({
        next: data => {
          this.musics = data;
          console.log('Müzikler:', data);
        },
        error: err => console.error('Ses listesi alınamadı:', err)
      });
  }

  toggleFavorite(item: MusicListModel, event: MouseEvent): void {
    event.stopPropagation();

    this.contentService.toggleFavoriteMusic(item.contentId).subscribe({
      next: res => {
        if (res.success) {
          item.isFavorite = res.isFavorite;
        }
      },
      error: err => console.error('Favori güncellenemedi:', err)
    });
  }

  playSound(item: MusicListModel): void {
    const id = item.contentId;
    const src = 'https://localhost:44399' + item.filePath;

    if (!this.audioElements[id]) {
      this.audioElements[id] = new Audio(src);
      this.audioElements[id].loop = true;
    }

    const audio = this.audioElements[id];

    if (!audio.paused) {
      // Durdurma zamanı
      const end = new Date().getTime();
      const elapsed = Math.floor((end - this.playStartTime[id]) / 1000);

      audio.pause();
      audio.currentTime = 0;
      item.isPlaying = false;

      // 🔥 Log gönder (yalnızca bu çalma süresi)
      this.contentService.logContentUsage({
        contentId: id,
        category: 1, // Music kategorisi
        durationInSeconds: elapsed
      }).subscribe({
        next: () => console.log(`Log kaydedildi: ${elapsed}s`),
        error: err => console.error('Log gönderilemedi:', err)
      });

      // Süreyi sıfırla
      this.playStartTime[id] = 0;

    } else {
      // Başlama zamanı
      this.playStartTime[id] = new Date().getTime();
      audio.play();
      item.isPlaying = true;
    }
  }

  get filteredMusics(): MusicListModel[] {
    return this.showOnlyFavorites
      ? this.musics.filter(m => m.isFavorite)
      : this.musics;
  }
}
