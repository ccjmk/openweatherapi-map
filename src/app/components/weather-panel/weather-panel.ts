import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { WeatherData } from "./weather-data/weather-data";
import { CurrentWeather } from '../../domain/current-weather';
import { ForecastItem } from '../../domain/forecast-item';
import { DegreesToDirectionsPipe } from '../../pipes/degrees-to-directions.pipe';

@Component({
  selector: 'app-weather-panel',
  imports: [NgTemplateOutlet, WeatherData, DegreesToDirectionsPipe],
  templateUrl: './weather-panel.html',
  styleUrl: './weather-panel.css',
})
export class WeatherPanel {
  weather = input.required<CurrentWeather | ForecastItem | undefined>();
  offset = input.required<number>(); // for allowing expanded data
}
