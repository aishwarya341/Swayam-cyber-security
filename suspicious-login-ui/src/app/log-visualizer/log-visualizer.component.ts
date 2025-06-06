import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';  // import NgIf directive


@Component({
  selector: 'app-log-visualizer',
  standalone: true,
  imports: [CommonModule, NgIf,NgChartsModule],
  templateUrl: './log-visualizer.component.html',
  styleUrl: './log-visualizer.component.css'
})
export class LogVisualizerComponent implements OnChanges {
  @Input() results: any;
 
  public barChartData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [{ data: [], label: 'Failed Attempts per IP' }] };
  public pieChartData: ChartConfiguration<'pie'>['data'] = { labels: ['Brute Force', 'Unusual Time', 'Normal'], datasets: [{ data: [0, 0, 0] }] };
 
  ngOnChanges() {
    if (!this.results) return;
 
    const ipCounts: { [ip: string]: number } = {};
    this.results.brute_force.forEach((entry: any) => {
      ipCounts[entry.ip] = (ipCounts[entry.ip] || 0) + 1;
    });
 
    this.barChartData.labels = Object.keys(ipCounts);
    this.barChartData.datasets[0].data = Object.values(ipCounts);
 
    this.pieChartData.datasets[0].data = [
      this.results.brute_force.length,
      this.results.unusual_times.length,
      100 - this.results.brute_force.length - this.results.unusual_times.length
    ];
  }
}
