import { Injectable } from '@angular/core';
import { LngLat } from 'maplibre-gl';
import { firstValueFrom } from 'rxjs';
import { OpenWeatherMapRestApi } from '../openweathermap-restapi';
import { Forecast } from '../../domain/forecast';

@Injectable({
  providedIn: 'root',
})
export class ForecastApi extends OpenWeatherMapRestApi {

  getWeatherForecast(lngLat: LngLat): Promise<Forecast> {
    return firstValueFrom(this.http.get<Forecast>(`${this.baseUrl}/data/2.5/forecast`,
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
