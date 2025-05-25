import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StressTestService } from '../../core/services/StressTestService';
import { Chart } from 'chart.js/auto';
import { StressSummary } from '../../models/stress-summary.model';
import { ProgressStats } from '../../models/progress-stats.model';
import { ContentCategory } from '../../models/goal.model';

@Component({
  standalone: true,
  selector: 'app-stress-report',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './stress-report.component.html',
  styleUrls: ['./stress-report.component.css']
})
export class StressReportComponent implements OnInit {
  lastResult: any = null;
  stressHistory: { date: string, score: number, level: string }[] = [];
  categoryUsage: { category: string, totalDuration: number }[] = [];

  // 🔧 null yapılabilir tanım
  summary: StressSummary | null = null;

  // 🔧 Enum type olarak tanımlandı
  selectedFilter: 'daily' | 'weekly' | 'monthly' = 'weekly';
  filterOptions: Array<'daily' | 'weekly' | 'monthly'> = ['daily', 'weekly', 'monthly'];

  totalDurationMinutes = 0;
  mostUsedCategory = '';
  dailyAverageMinutes = 0;

  private usageChartInstance: Chart | null = null;
  private stressChartInstance: Chart | null = null;

  progressStats: ProgressStats[] = [];

  goalForm: FormGroup;
  showGoalForm = false;
  ContentCategory = ContentCategory;

  constructor(
    private stressService: StressTestService,
    private fb: FormBuilder
  ) {
    this.goalForm = this.fb.group({
      category: [ContentCategory.Breathing, Validators.required],
      targetDays: [3, [Validators.required, Validators.min(1), Validators.max(7)]],
      targetMinutes: [30, [Validators.required, Validators.min(5)]]
    });
  }

  ngOnInit(): void {
    this.stressService.getLastResult().subscribe({
      next: (data) => {
        this.lastResult = data;
      },
      error: (err) => {
        console.error('Sonuç alınamadı:', err);
      }
    });
    this.stressService.getProgressStats().subscribe({
      next: (stats) => {
        console.log("Progress verisi:", stats);
        this.progressStats = stats.map(item => ({
          ...item,
          message: this.generateMotivationalMessage(item)
        }));
      }
    });

    this.loadSummary();
    this.loadStressHistory();
    this.loadUsageStats();
  }

  setFilter(filter: 'daily' | 'weekly' | 'monthly') {
    if (this.selectedFilter === filter) return;
    this.selectedFilter = filter;
    this.loadSummary();
    this.loadStressHistory();
    this.loadUsageStats();
  }

  loadSummary() {
    this.stressService.getSummary(this.selectedFilter).subscribe({
      next: (data) => {
        this.summary = data;
      },
      error: (err) => {
        console.error('Özet alınamadı:', err);
      }
    });
  }

  loadStressHistory() {
    this.stressService.getUserResults(this.selectedFilter).subscribe({
      next: (results) => {
        console.log("📈 Gelen stres geçmişi:", results);
        this.stressHistory = results.map((item: any) => ({
          date: new Date(item.createdAt).toLocaleString('tr-TR', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
          }),
          score: item.score,
          level: item.stressLevel
        }));
        setTimeout(() => this.drawChart(), 0);
      }
    });
  }

  loadUsageStats() {
    this.stressService.getUsageStats(this.selectedFilter).subscribe({
      next: (stats) => {
        this.totalDurationMinutes = stats.totalMinutes;
        this.mostUsedCategory = stats.mostUsedCategory;
        this.dailyAverageMinutes = stats.dailyAverageMinutes;

        this.stressService.getCategoryUsage(this.selectedFilter).subscribe({
          next: (usage) => {
            this.categoryUsage = usage;
            setTimeout(() => this.drawUsageChart(), 0);
          }
        });
      },
      error: (err) => {
        console.error('Kullanım istatistikleri alınamadı:', err);
      }
    });
  }
  getCategoryName(cat: string | number): string {
    const map: { [key: number]: string } = {
      0: 'Nefes',
      1: 'Müzik',
      2: 'Meditasyon',
      3: 'Oyun'
    };
    return map[+cat] || 'Bilinmeyen';
  }

  getColorForLevel(level: string): string {
    if (level.includes('Düşük')) return '#4caf50';
    if (level.includes('Orta')) return '#ffa000';
    if (level.includes('Yüksek')) return '#e53935';
    return '#9e9e9e';
  }

  drawChart() {
    const canvas = document.getElementById('stressChart') as HTMLCanvasElement;
    if (!canvas || !this.stressHistory.length) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 🔥 Eski grafik varsa sil
    this.stressChartInstance?.destroy();

    const scores = this.stressHistory.map(item => item.score);
    const dates = this.stressHistory.map(item => item.date);
    const pointColors = this.stressHistory.map(item => this.getColorForLevel(item.level));

    const createGradient = (chartContext: any) => {
      const { ctx, chartArea } = chartContext.chart;
      if (!chartArea) return null;
      const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradient.addColorStop(0, '#e53935');
      gradient.addColorStop(0.5, '#ffa000');
      gradient.addColorStop(1, '#4caf50');
      return gradient;
    };

    this.stressChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [{
          label: 'Stres Puanı',
          data: scores,
          fill: true,
          borderColor: createGradient,
          backgroundColor: 'rgba(66, 165, 245, 0.2)',
          tension: 0.4,
          pointBackgroundColor: pointColors,
          pointRadius: 5,
          pointHoverRadius: 7,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 40,
            title: { display: true, text: 'Stres Skoru' }
          },
          x: {
            title: { display: true, text: 'Tarih' }
          }
        }
      }
    });
  }


  drawUsageChart() {
    const canvas = document.getElementById('usageChart') as HTMLCanvasElement;
    if (!canvas || !this.categoryUsage.length) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 🔥 Eski grafik varsa sil
    this.usageChartInstance?.destroy();

    const translatedLabels: { [key: string]: string } = {
      Breathing: 'Nefes Egzersizi',
      Meditation: 'Meditasyon',
      Music: 'Rahatlatıcı Sesler',
      Game: 'Oyun'
    };

    const labels = this.categoryUsage.map(c => translatedLabels[c.category] || c.category);
    const durations = this.categoryUsage.map(c => c.totalDuration);
    const colors = [
      'rgba(255, 99, 132, 0.7)',
      'rgba(75, 192, 192, 0.7)',
      'rgba(255, 206, 86, 0.7)',
      'rgba(153, 102, 255, 0.7)'
    ];

    this.usageChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{
          data: durations,
          backgroundColor: colors,
          borderColor: colors.map(c => c.replace('0.7', '1')),
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'İçerik Kullanım Süresi',
            font: { size: 18 }
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const seconds = context.parsed;
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                return `${context.label}: ${mins} dk ${secs} sn`;
              }
            }
          },
          legend: {
            position: 'right'
          }
        }
      }
    });
  }
  generateMotivationalMessage(item: ProgressStats): string {
    if (item.goalCompleted) {
      return '🎉 Harika! Bu haftaki hedefini tamamladın.';
    } else if (item.completionRateDays >= 80 || item.completionRateMinutes >= 80) {
      return '💪 Çok yaklaştın, az kaldı!';
    } else if (item.completionRateDays >= 40 || item.completionRateMinutes >= 40) {
      return '🔄 Bu hafta biraz eksik kaldı, ama haftaya birlikte başarırız!';
    } else {
      return '🌱 Yeni bir başlangıç için hazır ol. Haftaya güzel bir ritim tutturabiliriz!';
    }
  }

  toggleGoalForm() {
    this.showGoalForm = !this.showGoalForm;
    if (!this.showGoalForm) {
      this.goalForm.reset({
        category: ContentCategory.Breathing,
        targetDays: 3,
        targetMinutes: 30
      });
    }
  }

  onSubmitGoal() {
    if (this.goalForm.valid) {
      this.stressService.setOrUpdateGoal(this.goalForm.value).subscribe({
        next: () => {
          this.stressService.getProgressStats().subscribe({
            next: (stats) => {
              console.log("Progress verisi:", stats);
              this.progressStats = stats.map(item => ({
                ...item,
                message: this.generateMotivationalMessage(item)
              }));
            }
          });
          this.toggleGoalForm();
        },
        error: (err) => {
          console.error('Hedef kaydedilemedi:', err);
        }
      });
    }
  }

}
