import { Component, OnInit, HostListener, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MeditationDetailModel } from '../../../../models/meditation-detail.model';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../../../core/services/ContentService';

@Component({
  selector: 'app-meditation-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meditation-details.component.html',
  styleUrls: ['./meditation-details.component.css']
})
export class MeditationDetailsComponent implements OnInit, OnDestroy {
  meditation!: MeditationDetailModel;
  contentId!: string;

  startTime = 0;
  totalDuration = 0;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private contentService: ContentService
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.loadMeditation();

    this.startTime = new Date().getTime();

    document.addEventListener('visibilitychange', this.trackVisibilityTime);
  }

  ngOnDestroy(): void {
    this.logDuration(); // sayfa kapatılırken log gönder
    document.removeEventListener('visibilitychange', this.trackVisibilityTime);
  }

  loadMeditation(): void {
    this.http.get<MeditationDetailModel>(`https://localhost:44399/api/MeditationContent/${this.contentId}`)
      .subscribe({
        next: data => this.meditation = data,
        error: err => console.error('Detay yüklenemedi:', err)
      });
  }

  trackVisibilityTime = () => {
    if (document.visibilityState === 'hidden') {
      const now = new Date().getTime();
      this.totalDuration += Math.floor((now - this.startTime) / 1000);
      this.startTime = now;
    } else if (document.visibilityState === 'visible') {
      this.startTime = new Date().getTime(); // aktif sekmeye dönünce yeniden başlat
    }
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    this.logDuration(); // sekme kapanmadan önce logla
  }

  private logDuration(): void {
    const now = new Date().getTime();
    const elapsed = Math.floor((now - this.startTime) / 1000);
    const total = this.totalDuration + elapsed;

    if (total < 2) return; // çok kısa logları atlama

    this.contentService.logContentUsage({
      contentId: this.contentId,
      category: 2,
      durationInSeconds: total
    }).subscribe({
      next: () => console.log(`Meditation log kaydedildi: ${total}s`),
      error: err => console.error('Log gönderilemedi:', err)
    });
  }
}
