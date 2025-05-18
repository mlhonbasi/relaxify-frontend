import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MeditationDetailModel } from '../../../../models/meditation-detail.model';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-meditation-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meditation-details.component.html',
  styleUrls: ['./meditation-details.component.css']
})
export class MeditationDetailsComponent implements OnInit {
  meditation!: MeditationDetailModel;
  contentId!: string;

  startTime = 0;
  totalDuration = 0;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.contentId = this.route.snapshot.paramMap.get('id')!;
    this.loadMeditation();

    this.startTime = new Date().getTime();

    document.addEventListener('visibilitychange', this.trackVisibilityTime);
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
    }
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: Event) {
    const now = new Date().getTime();
    this.totalDuration += Math.floor((now - this.startTime) / 1000);

    navigator.sendBeacon(
      `https://localhost:44399/api/meditation/log-duration?contentId=${this.contentId}&duration=${this.totalDuration}&endTime=${new Date().toISOString()}`
    );
  }
}
