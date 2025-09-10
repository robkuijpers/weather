import { Component, signal } from "@angular/core";
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { WeatherWidget } from '../weather-widget/weather-widget';

@Component({
  selector: 'weather-page',
  templateUrl: './weather-page.html',
  styleUrls: ['./weather-page.scss'],
  imports: [WeatherWidget, MatButtonModule, RouterLink, RouterLinkActive],

  standalone: true,
})
export class WeatherPage {
  pageTitle = 'Weather';

  city="Helmond"
  temperature="21"
  condition="Sunny"
  lastUpdated = new Date();

  weatherDetails = signal(true);

  refreshWeather() {
    throw new Error('Method not implemented.');
  }
};

