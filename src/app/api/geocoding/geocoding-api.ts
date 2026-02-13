import { Injectable } from '@angular/core';
import { LngLat } from 'maplibre-gl';
import { ReversedGeoLocationResp } from './reversed-geo-location.resp';
import { OpenWeatherMapRestApi } from '../openweathermap-restapi';
import { firstValueFrom, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GeocodingApi extends OpenWeatherMapRestApi {

  getLocationName(lngLat: LngLat): Promise<ReversedGeoLocationResp> {
    // several locations can be returned, but for demo's simplicity i'm considering just the first one
    return firstValueFrom(this.http.get<ReversedGeoLocationResp[]>(`${this.baseUrl}/geo/1.0/reverse`,
      {
        params: {
          lat: lngLat.lat,
          lon: lngLat.lng,
          limit: 1,
          appid: this.apiKey
        }
      }).pipe(map(res => res[0])));
  }
}
