import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiChatService } from '../../core/services/GeminiService';
import { StressTestService } from '../../core/services/StressTestService';
import { AchievementService } from '../../core/services/AchievementService';
import { forkJoin } from 'rxjs';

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
    ) {}

  ngOnInit(): void {}
  getPageContext() {
    const filter = 'weekly'; // veya seçilen filtreye göre parametre alınabilir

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

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;

    // Add user message
    this.messages.push({ text: this.newMessage, isUser: true });
    const userMessage = this.newMessage;
    this.newMessage = '';

    // Toplu sayfa verisini toplayıp Gemini'ye gönder
    this.getPageContext().subscribe(context => {
      const fullPrompt = {
        page: 'StressReport',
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
