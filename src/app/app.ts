import { Component } from '@angular/core';
import { ChartComponent } from './chart/chart';
import { ChartOptions } from './chart/chart.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChartComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {

  selectedType: 'line' | 'column' | 'pie' = 'line';

  chartData: ChartOptions = {
    type: 'line',
    title: 'Sales Report',
    series: [
      { name: 'Offline', value: 30, color: '#ef4444' },
      { name: 'Online', value: 70, color: '#3b82f6' },
      { name: 'Retail', value: 45, color: '#22c55e' }
    ]
  };

  onTypeChange() {

    this.chartData = {
      ...this.chartData,
      type: this.selectedType
    };
  }

}
