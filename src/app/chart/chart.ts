import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartOptions } from './chart.model';

@Component({
  selector: 'io-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrl: './chart.scss'
})
export class ChartComponent implements OnChanges {

  @Input() chartOptions!: ChartOptions;

  maxValue = 0;
  total = 0;

  pieSlices: any[] = [];

  ngOnChanges() {

    if (!this.chartOptions) return;

    this.maxValue = Math.max(
      ...this.chartOptions.series.map(item => item.value)
    );

    this.total = this.chartOptions.series.reduce(
      (sum, item) => sum + item.value,
      0
    );

    if (this.chartOptions.type === 'pie') {
      this.generatePieSlices();
    }
  }

  /* ================= LINE ================= */

  getLinePoints(): string {

    const width = 400;
    const height = 250;
    const padding = 40;

    const step =
      width / (this.chartOptions.series.length - 1);

    return this.chartOptions.series.map((item, index) => {

      const x = padding + index * step;

      const y =
        height -
        (item.value / this.maxValue) * (height - padding);

      return `${x},${y}`;

    }).join(' ');
  }

  /* ================= BAR ================= */

  getBarHeight(value: number): number {

    const maxHeight = 210;

    return (value / this.maxValue) * maxHeight;
  }

  /* ================= PIE ================= */

  generatePieSlices() {

    let cumulativeAngle = 0;
    const radius = 120;

    this.pieSlices = this.chartOptions.series.map(item => {

      const percentage = item.value / this.total;
      const angle = percentage * 360;

      const start = cumulativeAngle;
      const end = cumulativeAngle + angle;

      cumulativeAngle += angle;

      const path = this.describeArc(
        0,
        0,
        radius,
        start,
        end
      );

      return {
        ...item,
        path
      };
    });
  }

  polarToCartesian(
    centerX: number,
    centerY: number,
    radius: number,
    angle: number
  ) {

    const radians = (angle - 90) * Math.PI / 180;

    return {
      x: centerX + radius * Math.cos(radians),
      y: centerY + radius * Math.sin(radians)
    };
  }

  describeArc(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number
  ) {

    const start = this.polarToCartesian(
      x,
      y,
      radius,
      endAngle
    );

    const end = this.polarToCartesian(
      x,
      y,
      radius,
      startAngle
    );

    const largeArcFlag =
      endAngle - startAngle <= 180 ? '0' : '1';

    return [
      'M', x, y,
      'L', start.x, start.y,
      'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      'Z'
    ].join(' ');
  }
}
