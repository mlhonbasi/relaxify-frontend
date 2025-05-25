import { Component, Input, Output, EventEmitter} from '@angular/core';
import {CommonModule, DatePipe} from '@angular/common';
import { Achievement } from '../../core/services/AchievementService';

@Component({
  selector: 'app-badge-detail-modal',
  standalone: true,
  imports: [
    DatePipe,
    CommonModule,
  ],
  templateUrl: './badge-detail-modal.component.html',
  styleUrl: './badge-detail-modal.component.css'
})
export class BadgeDetailModalComponent {
  @Input() badge!: Achievement;
  @Input() visible: boolean = false;
  @Output() closed = new EventEmitter<void>();
  close(): void {
    console.log('📤 Modal kapanma tetiklendi');
    this.closed.emit();
  }
  getCategoryLabel(type: string): string {
    const map: { [key: string]: string } = {
      beginner: 'Başlangıç',
      consistency: 'İstikrar',
      content: 'İçerik',
      progress: 'Gelişim'
    };
    return map[type] || type;
  }

}
