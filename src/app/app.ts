import { Component, computed, inject, resource, untracked } from '@angular/core';
import { Map } from "./components/map/map";
import { LocationPanel } from "./components/location-panel/location-panel";
import { LngLat } from 'maplibre-gl';
import { StoreService } from './services/store.service';
import { GeocodingApi } from './api/geocoding/geocoding-api';
import { CurrentWeatherApi } from './api/current-weather/current-weather-api';
import { WeatherPanel } from "./components/weather-panel/weather-panel";
import { TimeNavigator } from "./components/time-navigator/time-navigator";
import { ForecastApi } from './api/forecast/forecast-api';
import { LayerSelector } from "./components/layer-selector/layer-selector";
import { LayerOptions } from './domain/layer-options';
import { ErrorToast } from "./components/error-toast/error-toast";
import { getResourceValue } from './helpers/get-resource-value';

@Component({
  selector: 'app-root',
  imports: [Map, LocationPanel, WeatherPanel, TimeNavigator, LayerSelector, ErrorToast],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private service = inject(StoreService);
  private geoCodingApi = inject(GeocodingApi);
  private currentWeatherApi = inject(CurrentWeatherApi);
  private forecastApi = inject(ForecastApi);

  mapProps = this.service.mapProps;

  private _lgnLat = computed(() => this.mapProps().lngLat);
  private _timeOffset = computed(() => this.mapProps().timeOffset);

  private locationResource = resource({
    params: () => ({ lngLat: this._lgnLat() }),
    loader: ({ params }) => this.geoCodingApi.getLocationName(params.lngLat),
  });

  private currentWeatherResource = resource({
    params: () => ({ lngLat: this._lgnLat() }),
    loader: async ({ params }) => this.currentWeatherApi.getCurrentWeather(params.lngLat),
  });

  private forecastWeatherResource = resource({
    params: () => ({ lngLat: this._lgnLat() }),
    loader: async ({ params }) => this.forecastApi.getWeatherForecast(params.lngLat)
  })

  showErrorToast = computed(() =>
    this.currentWeatherResource.status() === 'error'
    || this.forecastWeatherResource.status() === 'error'
    || this.locationResource.status() === 'error'
  );

  forecastDt = computed(() => {
    const timeOffset = this._timeOffset();
    if (timeOffset === 0) return undefined;
    return getResourceValue(this.forecastWeatherResource)?.list[timeOffset - 1].dt;
  })

  location = computed(() => getResourceValue(this.locationResource));

  selectedWeather = computed(() => {
    const timeOffset = this._timeOffset();
    if (timeOffset === 0) {
      // current weather
      return getResourceValue(this.currentWeatherResource);
    }
    // else forecast
    return getResourceValue(this.forecastWeatherResource)?.list[timeOffset - 1];
  })

  onLngLatChanged(val: LngLat) {
    this.service.setLngLat(val);
  }

  onTimeOffsetSliderChanged(val: number) {
    this.service.setTimeOffset(val);
  }

  onLayerChanged(val: LayerOptions) {
    this.service.setLayer(val);
  }

  onRetry() {
    if (untracked(this.currentWeatherResource.status) === 'error') {
      this.currentWeatherResource.reload();
    }
    if (untracked(this.forecastWeatherResource.status) === 'error') {
      this.forecastWeatherResource.reload();
    }
    if (untracked(this.locationResource.status) === 'error') {
      this.locationResource.reload();
    }
  }
}
