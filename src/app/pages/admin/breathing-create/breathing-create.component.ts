import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BreathingService } from '../../../core/services/BreathingService';
import { CreateBreathingContentRequest } from '../../../models/createbreathingcontentreq-model';

interface BreathingStep {
  title: string;
  description: string;
  duration: number;
}

@Component({
  selector: 'app-breathing-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './breathing-create.component.html',
  styleUrls: [
    './breathing-create.component.css',
    '../admin-styles.css'
  ]
})
export class BreathingCreateComponent {
  model = {
    title: '',
    description: '',
    imagePath: '',
    isActive: true
  };

  cycles: BreathingStep[][] = [];
  totalDuration: number = 0;

  constructor(
    private breathingService: BreathingService,
    private router: Router
  ) {}

  addCycle(): void {
    const newCycle: BreathingStep[] = [
      { title: 'Nefes Al', description: '', duration: 0 },
      { title: 'Nefes Tut', description: '', duration: 0 },
      { title: 'Nefes Ver', description: '', duration: 0 }
    ];
    this.cycles.push(newCycle);
    this.calculateTotalDuration();
  }

  removeCycle(index: number): void {
    this.cycles.splice(index, 1);
    this.calculateTotalDuration();
  }

  calculateTotalDuration(): void {
    this.totalDuration = this.cycles.reduce((total, cycle) => {
      return total + cycle.reduce((cycleTotal, step) => cycleTotal + step.duration, 0);
    }, 0);
  }

  onSubmit(): void {
    const createRequest: CreateBreathingContentRequest = {
      contentRequest: {
        title: this.model.title,
        description: this.model.description,
        imagePath: this.model.imagePath,
        isActive: this.model.isActive
      },
      stepCount: this.cycles.length,
      duration: this.totalDuration,
      steps: JSON.stringify(this.cycles)
    };

    this.breathingService.create(createRequest).subscribe({
      next: () => {
        alert('✅ Oluşturuldu');
        this.router.navigate(['/admin/contents']);
      },
      error: () => alert('❌ Oluşturma başarısız')
    });
  }
} 