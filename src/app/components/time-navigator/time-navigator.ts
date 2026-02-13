import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ForecastTimeOffsetPipe } from '../../pipes/forecast-time-offset.pipe';

@Component({
  selector: 'app-time-navigator',
  imports: [FormsModule, ForecastTimeOffsetPipe],
  templateUrl: './time-navigator.html',
  styleUrl: './time-navigator.css',
})
export class TimeNavigator {
  timeOffset = input.required<number>();
  forecastDt = input<number>();
  timeOffsetChanged = output<number>();

  onRelease(ev: Event) {
    const newOffset = (ev.target as HTMLInputElement)?.valueAsNumber || 0;
    this.timeOffsetChanged.emit(newOffset);
  }
}
