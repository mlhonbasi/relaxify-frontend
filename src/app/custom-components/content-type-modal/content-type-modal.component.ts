import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentCategory } from '../../models/content-category.model';

@Component({
  selector: 'app-content-type-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-overlay" (click)="onClose()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h3>İçerik Türü Seçin</h3>
          <button class="close-btn" (click)="onClose()">&times;</button>
        </div>
        <div class="modal-body">
          <div class="content-type-options">
            <button class="content-type-btn" (click)="onSelect(ContentCategory.Music)">
              <i class="bi bi-music-note-beamed"></i>
              <span>Müzik</span>
            </button>
            <button class="content-type-btn" (click)="onSelect(ContentCategory.Meditation)">
              <i class="bi bi-emoji-smile"></i>
              <span>Meditasyon</span>
            </button>
            <button class="content-type-btn" (click)="onSelect(ContentCategory.Breathing)">
              <i class="bi bi-wind"></i>
              <span>Nefes</span>
            </button>
            <button class="content-type-btn" (click)="onSelect(ContentCategory.Game)">
              <i class="bi bi-controller"></i>
              <span>Oyun</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .modal-content {
      background: white;
      border-radius: 12px;
      padding: 24px;
      width: 90%;
      max-width: 500px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .modal-header h3 {
      margin: 0;
      color: #2d3748;
      font-size: 1.5rem;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      color: #718096;
      cursor: pointer;
      padding: 4px;
    }

    .content-type-options {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .content-type-btn {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      background: white;
      cursor: pointer;
      transition: all 0.2s;
    }

    .content-type-btn:hover {
      border-color: #4299e1;
      background: #ebf8ff;
    }

    .content-type-btn i {
      font-size: 2rem;
      margin-bottom: 8px;
      color: #4299e1;
    }

    .content-type-btn span {
      font-size: 1rem;
      color: #4a5568;
      font-weight: 500;
    }
  `]
})
export class ContentTypeModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() select = new EventEmitter<ContentCategory>();
  
  ContentCategory = ContentCategory;

  onClose() {
    this.close.emit();
  }

  onSelect(category: ContentCategory) {
    this.select.emit(category);
  }
} 