import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AgentChatService, AgentChatTurn } from '../../core/services/AgentChatService';

interface ChatMessage {
  text: string;
  isUser: boolean;
  tools?: string[];
}

// Agent'ın kullandığı araçların kullanıcıya gösterilen adları.
const TOOL_LABELS: Record<string, string> = {
  get_stress_history: 'stres geçmişi',
  predict_next_stress: 'stres tahmini (ML)',
  recommend_content: 'içerik önerisi (ML)',
  get_usage_summary: 'kullanım özeti',
  get_goal_progress: 'hedefler',
  search_knowledge: 'bilgi tabanı',
};

const MAX_HISTORY = 10;
const MAX_PAGE_CONTEXT = 1500;

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.scss']
})
export class ChatWidgetComponent {
  isOpen = false;
  isLoading = false;
  messages: ChatMessage[] = [];
  newMessage = '';

  // Sayfa adı ve (varsa) kullanıcının baktığı içerik. Kullanıcının kendi verisini
  // (stres, kullanım, hedefler) agent araçlarla kendisi çekiyor; burada gönderilmiyor.
  @Input() page: string = 'Home';
  @Input() meditationContext: any = null;
  @Input() meditationDetailContext: any = null;
  @Input() breathingContext: any = null;
  @Input() breathingDetailContext: any = null;
  @Input() gameContext?: any;

  constructor(private agentChatService: AgentChatService) {}

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    const text = this.newMessage.trim();
    if (!text || this.isLoading) return;

    const history: AgentChatTurn[] = this.messages
      .slice(-MAX_HISTORY)
      .map(m => ({ role: m.isUser ? 'user' : 'assistant', content: m.text }));

    this.messages.push({ text, isUser: true });
    this.newMessage = '';
    this.isLoading = true;

    this.agentChatService.chat({
      message: text,
      history,
      page: this.page,
      pageContext: this.buildPageContext(),
    }).subscribe({
      next: response => {
        const tools = [...new Set(response.toolCalls.map(c => TOOL_LABELS[c.name] ?? c.name))];
        this.messages.push({ text: response.reply, isUser: false, tools });
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        // 429: dakikalık veya günlük mesaj sınırı; backend'in mesajı kullanıcıya gösterilir.
        const message = error.status === 429 && error.error?.message
          ? error.error.message
          : error.status === 503
            ? 'Asistan şu an kullanılamıyor.'
            : 'Üzgünüm, bir hata oluştu.';
        this.messages.push({ text: message, isUser: false });
        this.isLoading = false;
      }
    });
  }

  private buildPageContext(): string | undefined {
    const context = this.meditationDetailContext ?? this.breathingDetailContext
      ?? this.meditationContext ?? this.breathingContext ?? this.gameContext;
    if (!context) return undefined;

    const text = JSON.stringify(context);
    return text.length > MAX_PAGE_CONTEXT ? text.slice(0, MAX_PAGE_CONTEXT - 1) + '…' : text;
  }
}
