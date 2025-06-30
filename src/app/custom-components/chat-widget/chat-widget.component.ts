import {Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiChatService } from '../../core/services/GeminiService';
import { StressTestService } from '../../core/services/StressTestService';
import { AchievementService } from '../../core/services/AchievementService';
import {forkJoin, of} from 'rxjs';
import {ContentService} from '../../core/services/ContentService';

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.scss']
})
export class ChatWidgetComponent implements OnInit {
  isOpen = false;
  messages: { text: string; isUser: boolean }[] = [];
  newMessage = '';

  constructor(
    private geminiService: GeminiChatService,
    private stressService: StressTestService,
    private achievementService: AchievementService,
    private contentService: ContentService,
    ) {}
  @Input() page: string = 'Home';
  @Input() meditationContext: any = null;
  @Input() meditationDetailContext: any = null;
  @Input() breathingContext: any = null;
  @Input() breathingDetailContext: any = null;
  @Input() gameContext?: any;


  ngOnInit(): void {}
  getPageContext() {
    if (this.page === 'Home') {
      return of({
        info: 'User is on the home page. No content data is available.'
      });
    }
    const filter = 'weekly'; // veya seçilen filtreye göre parametre alınabilir

    if (this.page === 'StressReport') {
      return forkJoin({
        lastResult: this.stressService.getLastResult(),
        summary: this.stressService.getSummary(filter),
        progressStats: this.stressService.getProgressStats(),
        userResults: this.stressService.getUserResults(filter),
        usageStats: this.stressService.getUsageStats(filter),
        categoryUsage: this.stressService.getCategoryUsage(filter),
        badges: this.achievementService.getAchievements()
      });
    }
    if (this.page === 'MusicList') {
      return forkJoin({
        musicSummary: this.contentService.getMusicSummary('week'),
        feedbackDistribution: this.contentService.getMusicFeedbackDistribution()
      });
    }
    if (this.page === 'MeditationList') {
      return of(this.meditationContext ?? {
        info: 'Meditasyon listesi bağlamı eksik.'
      });
    }
    if (this.page === 'MeditationDetail') {
      return of(this.meditationDetailContext ?? {
        info: 'Meditasyon detay bağlamı eksik.'
      });
    }
    if (this.page === 'BreathingList') {
      return of(this.breathingContext ?? {
        info: 'Nefes listesi bağlamı eksik.'
      });
    }
    if (this.page === 'BreathingDetail') {
      return of(this.breathingDetailContext ?? {
        info: 'Nefes egzersizi detay verisi henüz yüklenmemiş.'
      });
    }
    if (this.page === 'GameList') {
      return of(this.gameContext ?? {
        info: 'Oyun listesi bağlamı eksik.'
      });
    }

    return of({});
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    console.log("Aktif sayfa:", this.page);

    if (!this.newMessage.trim()) return;

    // Add user message
    this.messages.push({ text: this.newMessage, isUser: true });
    const userMessage = this.newMessage;
    this.newMessage = '';

    // Toplu sayfa verisini toplayıp Gemini'ye gönder
    this.getPageContext().subscribe(context => {
      const fullPrompt = {
        page: this.page,
        context: context,
        userMessage: userMessage
      };

      this.geminiService.sendPrompt(fullPrompt).subscribe({
        next: (response) => {
          this.messages.push({ text: response.response, isUser: false });
        },
        error: (error) => {
          console.error('Error sending message:', error);
          this.messages.push({ text: 'Üzgünüm, bir hata oluştu.', isUser: false });
        }
      });
    });
  }

}
