import {
  Component,
  Input,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnChanges,
  HostListener
} from '@angular/core';

@Component({
  selector: 'app-heatmap',
  templateUrl: './heatmap.component.html',
  styleUrls: ['./heatmap.component.css'],
})
export class HeatmapComponent implements AfterViewInit, OnChanges {

  @ViewChild('heatmapCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('tooltipRef') tooltipRef!: ElementRef<HTMLDivElement>;

  @Input() history: Date[] = [];

  ctx!: CanvasRenderingContext2D;

  readonly cellSize = 12;
  readonly cellGap = 3;

  readonly daysInWeek = 7;
  year = new Date().getFullYear();
  start = new Date(this.year, 0, 1);
  end = new Date(this.year, 11, 31);

  // store all dates with x,y positions for tooltip lookup
  cellPositions: {
    x: number;
    y: number;
    date: Date;
    completed: boolean;
  }[] = [];

  ngAfterViewInit() {
    this.init();
  }

  ngOnChanges() {
    if (this.canvasRef) this.init();
  }

  init() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.cellPositions = [];
    this.drawHeatmap();
  }

  drawHeatmap() {
    const historySet = new Set(
      this.history.map(d => new Date(d).toDateString())
    );

    const totalDays =
      Math.floor((this.end.getTime() - this.start.getTime()) / 86400000) + 1;

    let week = 0;

    for (let i = 0; i < totalDays; i++) {

      const date = new Date(this.start);
      date.setDate(this.start.getDate() + i);

      const day = date.getDay(); // 0-6 (Sun-Sat)

      if (day === 0 && i !== 0) week++; // new week on Sunday

      const completed = historySet.has(date.toDateString());
      const intensity = completed ? 4 : 0;

      const color = this.getColor(intensity);
      const x = week * (this.cellSize + this.cellGap);
      const y = day * (this.cellSize + this.cellGap);

      this.drawCell(x, y, color);

      this.cellPositions.push({ x, y, date, completed });
    }
  }

  getColor(level: number): string {
    switch (level) {
      case 1: return '#c6e48b';
      case 2: return '#7bc96f';
      case 3: return '#239a3b';
      case 4: return '#196127';
      default: return '#ebedf0';
    }
  }

  drawCell(x: number, y: number, color: string) {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x, y, this.cellSize, this.cellSize);

    this.ctx.strokeStyle = '#ddd';
    this.ctx.strokeRect(x, y, this.cellSize, this.cellSize);
  }

  // Listen to mouse move
  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (!this.canvasRef) return;

    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    const tooltip = this.tooltipRef.nativeElement;

    let found = false;

    for (const cell of this.cellPositions) {
      if (
        mouseX >= cell.x &&
        mouseX <= cell.x + this.cellSize &&
        mouseY >= cell.y &&
        mouseY <= cell.y + this.cellSize
      ) {
        tooltip.style.display = 'block';
        tooltip.style.left = `${event.clientX + 10}px`;
        tooltip.style.top = `${event.clientY + 10}px`;

        tooltip.innerHTML = `
          <strong>${cell.date.toDateString()}</strong><br>
          ${cell.completed ? 'Completed ✔️' : 'Not completed ❌'}
        `;

        found = true;
        break;
      }
    }

    if (!found) {
      tooltip.style.display = 'none';
    }
  }
}
