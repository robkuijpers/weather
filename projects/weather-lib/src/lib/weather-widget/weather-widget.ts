import { Component, input, model, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'weather-widget',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule],
  template: `
    <mat-card class="weather-card" appearance="outlined">
      <mat-card-header class="weather-header">
        <mat-card-title>Weather</mat-card-title>
        <mat-card-subtitle>Weather in {{ city() }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content class="weather-content">
        <div>
          <img src="{{ imageUrl }}" alt="Weather Icon" class="weather-icon">
          <h2>{{ temperature() }} °C</h2>
          <p>{{ condition() }}</p>
          <p class="last-update">Last update {{ lastUpdated() | date: 'short'}}</p>
        </div>
      </mat-card-content>
      @if (expanded()) {
        <mat-card-footer class="weather-footer">
          <mat-card-actions>
            <button mat-mini-fab (click)="refresh.emit()">
              <mat-icon aria-label="refresh" color="primary">refresh</mat-icon>
            </button>
          </mat-card-actions>
        </mat-card-footer>
      }
    </mat-card>
  `,
  styleUrl:  './weather-widget.scss',
})
export class WeatherWidget {
  // Input signals
  city = input.required<string>();
  temperature = input.required<string>();
  condition = input.required<string>();
  lastUpdated = input.required<Date>();
  imageUrl = '/sunny.png';

  // Output signals
  refresh = output<void>();

  // Two way model binding signal
  expanded = model<boolean>(true);

  onRefreshClick() {
    this.refresh.emit();
  }
}
