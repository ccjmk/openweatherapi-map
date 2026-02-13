import { Injectable } from '@angular/core';
import { OpenWeatherMapRestApi } from '../openweathermap-restapi';
import { LngLat } from 'maplibre-gl';
import { firstValueFrom } from 'rxjs';
import { CurrentWeather } from '../../domain/current-weather';

@Injectable({
  providedIn: 'root',
})
export class CurrentWeatherApi extends OpenWeatherMapRestApi {

  getCurrentWeather(lngLat: LngLat): Promise<CurrentWeather> {
    return firstValueFrom(this.http.get<CurrentWeather>(`${this.baseUrl}/data/2.5/weather`,
      {
        params: {
          lat: lngLat.lat,
          lon: lngLat.lng,
          units: this.DEFAULT_UNITS,
          appid: this.apiKey
        }
      }));
  }
}