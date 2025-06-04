import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MusicListModel } from '../../../../models/music.model';
import { ContentService } from '../../../../core/services/ContentService';
import {FeedbackModalComponent} from '../../../../custom-components/feedback-modal/feedback-modal.component';
import {ContentCategory} from '../../../../models/content-category.model';
import {MusicSummary, SummaryRange} from '../../../../models/music-summary.model';
import {MusicFeedbackDistribution} from '../../../../models/music-feedback-distribution.model';
import {MusicFeedbackDetail} from '../../../../models/music-feedback-detail.model';
import {API_CONFIG} from '../../../../core/config/api.config';
@Component({
  selector: 'app-music-list',
  standalone: true,
  imports: [CommonModule, FormsModule, FeedbackModalComponent],
  templateUrl: './music-list.component.html',
  styleUrls: ['./music-list.component.css']
})
export class MusicListComponent implements OnInit {
  musics: MusicListModel[] = [];
  showOnlyFavorites = false;
  openFeedbackType: number | null = null;

  musicSummary: MusicSummary | null = null;

  audioElements: Record<string, HTMLAudioElement> = {};
  playStartTime: Record<string, number> = {};
  totalDurations: Record<string, number> = {};

  selectedContentId: string | null = null;
  showFeedbackModal = false;
  feedbackDuration: number = 0;

  feedbackDetailsMap: { [key: number]: MusicFeedbackDetail[] } = {};
  isFeedbackLoaded: { [key: number]: boolean } = {};

  selectedRange: SummaryRange = 'week';
  feedbackDistribution: MusicFeedbackDistribution | null = null;

  constructor(
    private http: HttpClient,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.loadMusic();
    this.refreshMusicSummary();
    this.contentService.getMusicFeedbackDistribution().subscribe({
      next: data => this.feedbackDistribution = data,
      error: err => console.error('Feedback dağılımı alınamadı:', err)
    });

    setInterval(() => {
      this.musics
        .filter(m => m.isPlaying)
        .forEach(m => this.getElapsedTime(m.contentId));
    }, 1000);
  }

  loadMusic(): void {
    this.http.get<MusicListModel[]>(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CONTENT.MUSIC}`)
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
  get totalFeedbackCount(): number {
    const d = this.feedbackDistribution;
    return d ? d.relaxedCount + d.neutralCount + d.stressedCount : 0;
  }

  getFeedbackPercent(count: number): number {
    const total = this.totalFeedbackCount;
    return total === 0 ? 0 : Math.round((count / total) * 100);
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
      const startTime = this.playStartTime[id];
      const end = Date.now();
      const elapsed = startTime ? Math.floor((end - startTime) / 1000) : 0;

      audio.pause();
      audio.currentTime = 0;
      item.isPlaying = false;

      this.contentService.logContentUsage({
        contentId: id,
        category: 1, // Music
        durationInSeconds: elapsed
      }).subscribe({
        next: () => console.log(`Log kaydedildi: ${elapsed}s`),
        error: err => console.error('Log gönderilemedi:', err)
      });
      this.refreshMusicSummary();
      if (this.canShowFeedback(id)) {
        this.selectedContentId = id;
        const duration = elapsed;
        this.feedbackDuration = duration;
        this.showFeedbackModal = true;
        this.markFeedbackShown(id);
      }

      this.playStartTime[id] = 0;

    } else {
      // Başlama zamanı
      this.playStartTime[id] = Date.now();
      audio.play();
      item.isPlaying = true;
    }
  }
  refreshMusicSummary() {
    this.contentService.getMusicSummary(this.selectedRange).subscribe({
      next: summary => {
        this.musicSummary = summary;
      },
      error: err => console.error('Özet alınamadı:', err)
    });
  }

  // playSound(item: MusicListModel): void {
  //   const id = item.contentId;
  //   const src = 'https://localhost:44399' + item.filePath;
  //
  //   if (!this.audioElements[id]) {
  //     this.audioElements[id] = new Audio(src);
  //     this.audioElements[id].loop = true;
  //   }
  //
  //   const audio = this.audioElements[id];
  //
  //   if (!audio.paused) {
  //     // Durdurma zamanı
  //     const end = new Date().getTime();
  //     const elapsed = Math.floor((end - this.playStartTime[id]) / 1000);
  //
  //     audio.pause();
  //     audio.currentTime = 0;
  //     item.isPlaying = false;
  //
  //     // 🔥 Log gönder (yalnızca bu çalma süresi)
  //     this.contentService.logContentUsage({
  //       contentId: id,
  //       category: 1, // Music kategorisi
  //       durationInSeconds: elapsed
  //     }).subscribe({
  //       next: () => console.log(`Log kaydedildi: ${elapsed}s`),
  //       error: err => console.error('Log gönderilemedi:', err)
  //     });
  //     if (this.canShowFeedback(id)) {
  //       this.selectedContentId = id;
  //       this.showFeedbackModal = true;
  //       this.markFeedbackShown(id);
  //     }
  //     // Süreyi sıfırla
  //     this.playStartTime[id] = 0;
  //
  //   } else {
  //     // Başlama zamanı
  //     this.playStartTime[id] = new Date().getTime();
  //     audio.play();
  //     item.isPlaying = true;
  //   }
  // }
  getElapsedTime(contentId: string): string {
    const startTime = this.playStartTime[contentId];
    if (!startTime) return '00:00';

    const elapsedMs = new Date().getTime() - startTime;
    const elapsedSec = Math.floor(elapsedMs / 1000);
    const minutes = Math.floor(elapsedSec / 60).toString().padStart(2, '0');
    const seconds = (elapsedSec % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }
  handleFeedback(feedbackType: 'relaxed' | 'neutral' | 'stressed') {
    console.log('Kullanıcı geri bildirimi:', feedbackType);
    const feedbackMap = {
      relaxed: 0,
      neutral: 1,
      stressed: 2
    };
    const contentId = this.selectedContentId!;
    const duration = this.feedbackDuration;
    const category = ContentCategory.Music; // Music sabit değer veya yukarıda gösterdiğim gibi al
    this.contentService.uploadFeedback({
      contentId,
      duration,
      category,
      feedback: feedbackMap[feedbackType]
    }).subscribe({
      next: (res) => console.log('✅ Feedback kaydedildi:', res),
      error: (err) => console.error('🚫 Feedback gönderilemedi:', err)
    });

  }
  canShowFeedback(contentId: string): boolean {
    const key = `feedback-shown-${contentId}`;
    if (localStorage.getItem(key)) return false;

    const today = new Date().toISOString().split('T')[0];
    const countKey = `feedback-count-${today}`;
    const count = +(localStorage.getItem(countKey) || 0);

    if (count >= 3) return false;

    return true;
  }
  getCountByType(type: number): number {
    if (!this.feedbackDistribution) return 0;
    return type === 0 ? this.feedbackDistribution.relaxedCount
      : type === 1 ? this.feedbackDistribution.neutralCount
        : this.feedbackDistribution.stressedCount;
  }
  loadFeedbackDetails(type: number): void {
    if (this.openFeedbackType === type) {
      this.openFeedbackType = null;
      this.feedbackDetailsMap[type] = [];
    } else {
      this.openFeedbackType = type;
      this.contentService.getFeedbackDetails(type).subscribe({
        next: (details: MusicFeedbackDetail[]) => {
          this.feedbackDetailsMap[type] = details;
          this.isFeedbackLoaded[type] = true;
        },
        error: (err) => {
          console.error('Feedback detay alınamadı:', err);
          this.isFeedbackLoaded[type] = true;
        }
      });
    }
  }
  playContentById(contentId: string) {
    const item = this.musics.find(m => m.contentId === contentId);
    if (item) {
      this.playSound(item);
    }
  }

  markFeedbackShown(contentId: string): void {
    const key = `feedback-shown-${contentId}`;
    localStorage.setItem(key, '1');

    const today = new Date().toISOString().split('T')[0];
    const countKey = `feedback-count-${today}`;
    const count = +(localStorage.getItem(countKey) || 0);
    localStorage.setItem(countKey, (count + 1).toString());
  }

  get filteredMusics(): MusicListModel[] {
    return this.showOnlyFavorites
      ? this.musics.filter(m => m.isFavorite)
      : this.musics;
  }

  closeFeedbackDetails() {
    this.openFeedbackType = null;
    // İsteğe bağlı olarak, modal kapandığında yüklenmiş detayları temizleyebilirsiniz
    // this.feedbackDetailsMap = {};
    // this.isFeedbackLoaded = {};
  }
}
