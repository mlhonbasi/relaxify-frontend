import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedback-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feedback-modal.component.html',
  styleUrls: ['./feedback-modal.component.css']
})
export class FeedbackModalComponent {
  @Input() visible: boolean = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onSubmit = new EventEmitter<'relaxed' | 'neutral' | 'stressed'>();

  submit(feedback: 'relaxed' | 'neutral' | 'stressed') {
    this.onSubmit.emit(feedback);
    this.onClose.emit();
  }
}
