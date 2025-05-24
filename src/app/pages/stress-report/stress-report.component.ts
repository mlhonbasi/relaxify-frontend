import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {StressTestService} from '../../core/services/StressTestService';
import {Chart} from 'chart.js/auto';
import { forkJoin } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-stress-report',
  imports: [CommonModule],
  templateUrl: './stress-report.component.html',
  styleUrls: ['./stress-report.component.css']
})
export class StressReportComponent implements OnInit {
  lastResult: any = null;
  stressHistory: { date: string, score: number, level: string }[] = [];
  categoryUsage: { category: string, totalDuration: number }[] = [];

  constructor(private stressService: StressTestService) {}

  ngOnInit(): void {
    this.stressService.getLastResult().subscribe({
      next: (data) => {
        this.lastResult = data;
        console.log('Son test sonucu:', data);
      },
      error: (err) => {
        console.error('Sonuç alınamadı:', err);
      }
    });

    forkJoin({
      stressHistory: this.stressService.getUserResults(),
      categoryUsage: this.stressService.getCategoryUsage()
    }).subscribe({
      next: (results) => {
        this.stressHistory = results.stressHistory.map((item: any) => ({
          date: new Date(item.createdAt).toLocaleString('tr-TR', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
          }),
          score: item.score,
          level: item.stressLevel
        }));
        this.categoryUsage = results.categoryUsage;

        console.log('Stres geçmişi (grafik için):', this.stressHistory);
        console.log('Kategorik kullanım süresi:', this.categoryUsage);

        // Wait for DOM to update after data is available
        setTimeout(() => {
          this.drawChart();
          console.log('🧩 drawUsageChart çağrılıyor');
          this.drawUsageChart();
        }, 0);

      },
      error: (err) => {
        console.error('Grafik verileri yüklenemedi:', err);
      }
    });

  }
  getColorForLevel(level: string): string {
    if (level.includes('Düşük')) return '#4caf50'; // yeşil
    if (level.includes('Orta')) return '#ffa000';  // turuncu
    if (level.includes('Yüksek')) return '#e53935'; // kırmızı
    return '#9e9e9e'; // gri fallback
  }

  drawChart() {
    const canvas = document.getElementById('stressChart') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');

    if (!ctx || !this.stressHistory.length) {
      console.error('Stress chart canvas not found or data is empty.');
      return;
    }

    const scores = this.stressHistory.map(item => item.score);
    const dates = this.stressHistory.map(item => item.date);
    const pointColors = this.stressHistory.map(item =>
      this.getColorForLevel(item.level)
    );
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);

// Alt → üst (yeşil → kırmızı)
    gradient.addColorStop(0, '#e53935'); // en yüksek (kırmızı)
    gradient.addColorStop(0.5, '#ffa000'); // orta (sarı)
    gradient.addColorStop(1, '#4caf50'); // en düşük (yeşil)

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: dates,
        datasets: [{
          label: 'Stres Puanı',
          data: scores,
          fill: true,
          borderColor: gradient,
          backgroundColor: 'rgba(66, 165, 245, 0.2)',
          tension: 0.4,
          pointBackgroundColor: pointColors,
          pointRadius: 5,
          pointHoverRadius : 7,
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            max: 40,
            title: {
              display: true,
              text: 'Stres Skoru'
            }
          },
          x: {
            title: {
              display: true,
              text: 'Tarih',
            }

          }
        }
      }
    });
  }
  drawUsageChart() {
    const canvas = document.getElementById('usageChart') as HTMLCanvasElement;
    console.log('Canvas (usageChart):', canvas);  // null gelirse DOM'da yok!
    if (!canvas || !this.categoryUsage.length) {
      console.error('Usage chart canvas not found or data is empty.');
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
       console.error('Usage chart canvas context not found.');
       return;
    }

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

    new Chart(ctx, {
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
        plugins: {
          title: {
            display: true,
            text: 'İçerik Kullanım Süresi',
            font: { size: 18 }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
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


}
