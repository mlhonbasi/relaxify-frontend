import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StressTestService } from '../../core/services/StressTestService';
import { Chart } from 'chart.js/auto';
import { StressSummary } from '../../models/stress-summary.model';
import { ProgressStats } from '../../models/progress-stats.model';
import { ContentCategory } from '../../models/goal.model';
import { AchievementService, Achievement } from '../../core/services/AchievementService';
import confetti from 'canvas-confetti';
import {BadgeDetailModalComponent} from '../../custom-components/badge-detail-modal/badge-detail-modal.component';
@Component({
  standalone: true,
  selector: 'app-stress-report',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, BadgeDetailModalComponent],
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

  selectedBadgeFilter: string = 'all';

  progressStats: ProgressStats[] | null = null;
  badges: Achievement[] = [];

  selectedBadge: Achievement | null = null;
  showBadgeModal = false;

  goalForm: FormGroup;
  showGoalForm = false;
  ContentCategory = ContentCategory;

  constructor(
    private stressService: StressTestService,
    private achievementService: AchievementService,
    private fb: FormBuilder
  ) {
    this.goalForm = this.fb.group({
      category: [ContentCategory.Breathing, Validators.required],
      targetDays: [3, [Validators.required, Validators.min(1), Validators.max(7)]],
      targetMinutes: [30, [Validators.required, Validators.min(5)]],
      minimumDailyMinutes: [5, [Validators.required, Validators.min(1)]]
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
        this.progressStats = stats.map(item => ({
          ...item,
          message: this.generateMotivationalMessage(item),
          weeklyStatus: this.getWeeklyStatus(item.activeDates)
        }));
      },
      error: () => {
        this.progressStats = []; // veya null da kalabilir
      }
    });


    this.loadSummary();
    this.loadStressHistory();
    this.loadUsageStats();
    this.achievementService.getAchievements().subscribe({
      next: (data) => {
        this.badges = data;

        // 📦 Daha önce kazanılmış rozet isimleri
        const previouslyEarned: string[] = JSON.parse(localStorage.getItem('earnedBadges') || '[]');

        // 🆕 Bu oturumda yeni kazanılan rozetler
        const newlyEarned = this.badges.filter(b =>
          b.achieved &&
          b.achievedAt &&
          !previouslyEarned.includes(b.name)
        );

        if (newlyEarned.length > 0) {
          this.launchConfetti(); // 🎉 kutlama animasyonu

          // 🧠 Yeni rozetleri kaydet
          const allEarned = [...new Set([...previouslyEarned, ...newlyEarned.map(b => b.name)])];
          localStorage.setItem('earnedBadges', JSON.stringify(allEarned));
        }
      }
    });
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
  launchConfetti(): void {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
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
  getWeekDayNames(dates: string[]): string[] {
    return dates.map(dateStr => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('tr-TR', { weekday: 'short' }); // Örn: "Paz"
    });
  }
  get filteredBadges(): Achievement[] {
    if (this.selectedBadgeFilter === 'all') return this.badges;
    return this.badges.filter(b => b.type === this.selectedBadgeFilter);
  }
  getWeeklyStatus(dates: string[]): { day: string, active: boolean }[] {
    const activeDays = dates.map(d => new Date(d).getDay()); // 0 = Paz, 1 = Pzt, ...
    const weekDays = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

    return weekDays.map((day, index) => {
      const jsDayIndex = (index + 1) % 7; // çünkü JS'te 0 = Paz, bizim listede 0 = Pzt
      return {
        day,
        active: activeDays.includes(jsDayIndex)
      };
    });
  }


  openBadgeDetail(badge: Achievement): void {
    this.selectedBadge = badge;
    this.showBadgeModal = true;
  }

  closeBadgeDetail(): void {
    console.log('❌ Modal kapatılıyor');
    this.showBadgeModal = false;
    this.selectedBadge = null;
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
  get totalBadgeCount(): number {
    return this.badges.length;
  }

  get achievedBadgeCount(): number {
    return this.badges.filter(b => b.achieved).length;
  }
  get latestBadge(): Achievement | null {
    const earned = this.badges
      .filter(b => b.achieved && b.achievedAt)
      .sort((a, b) => new Date(b.achievedAt!).getTime() - new Date(a.achievedAt!).getTime());

    return earned.length > 0 ? earned[0] : null;
  }

  getColorForLevel(level: string): string {
    if (level.includes('Düşük')) return '#4caf50';
    if (level.includes('Orta')) return '#ffa000';
    if (level.includes('Yüksek')) return '#e53935';
    return '#9e9e9e';
  }

  drawChart() {
    const canvas = document.getElementById('stressChart') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.stressChartInstance?.destroy();

    const hasData = this.stressHistory.length > 0;
    const scores = hasData ? this.stressHistory.map(item => item.score) : [0];
    const dates = hasData ? this.stressHistory.map(item => item.date) : ['Veri Yok'];
    const pointColors = hasData
      ? this.stressHistory.map(item => this.getColorForLevel(item.level))
      : ['#ccc'];

    this.stressChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [{
          label: 'Stres Puanı',
          data: scores,
          fill: true,
          borderColor: '#ccc',
          backgroundColor: hasData ? 'rgba(66, 165, 245, 0.2)' : 'rgba(200, 200, 200, 0.2)',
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
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.usageChartInstance?.destroy();

    const hasData = this.categoryUsage.length > 0;
    const translatedLabels: { [key: string]: string } = {
      Breathing: 'Nefes Egzersizi',
      Meditation: 'Meditasyon',
      Music: 'Rahatlatıcı Sesler',
      Game: 'Oyun'
    };

    const labels = hasData
      ? this.categoryUsage.map(c => translatedLabels[c.category] || c.category)
      : ['Veri Yok'];

    const durations = hasData
      ? this.categoryUsage.map(c => c.totalDuration)
      : [1];

    const colors = hasData
      ? [
        'rgba(255, 99, 132, 0.7)',
        'rgba(75, 192, 192, 0.7)',
        'rgba(255, 206, 86, 0.7)',
        'rgba(153, 102, 255, 0.7)'
      ]
      : ['#ccc'];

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
                if (!hasData) return 'Veri Yok';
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
