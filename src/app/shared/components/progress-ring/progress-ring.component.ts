import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-ring',
  standalone: true,
  imports: [NgIf],
  templateUrl: './progress-ring.component.html',
  styleUrl: './progress-ring.component.css'
})
export class ProgressRingComponent {
  @Input({ required: true }) value = 0;
  @Input({ required: true }) max = 100;
  @Input() label = '';

  get percentage(): number {
    return Math.min(100, Math.round((this.value / this.max) * 100));
  }
}
