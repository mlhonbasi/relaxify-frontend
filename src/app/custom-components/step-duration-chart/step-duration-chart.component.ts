import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration, ChartType } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import {MeditationStep} from '../../models/meditation-detail.model';
import {StepDuration} from '../../models/step-duration.model';

@Component({
  selector: 'app-step-duration-chart',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './step-duration-chart.component.html',
  styleUrls: ['./step-duration-chart.component.css']
})
export class StepDurationChartComponent implements OnInit {
  @Input() stepDurations: { stepIndex: number; durationInSeconds: number }[] = [];
  @Input() steps: MeditationStep[] = [];

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Süre (saniye)',
        backgroundColor: 'rgba(34,197,94,0.8)',  // Tailwind yeşil-500
        hoverBackgroundColor: 'rgba(21,128,61,1)'
      }
    ]
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        beginAtZero: true
      }
    }
  };

  barChartType: 'bar' = 'bar';


  ngOnInit(): void {
    this.barChartData.labels = this.stepDurations.map(sd => {
      const step = this.steps?.[sd.stepIndex];
      return step?.title || `Adım ${sd.stepIndex + 1}`;
    });

    // this.barChartData.labels = this.stepDurations.map(sd => this.steps[sd.stepIndex]?.title || `Adım ${sd.stepIndex + 1}`);
    this.barChartData.datasets[0].data = this.stepDurations.map(sd => sd.durationInSeconds);
  }
}
