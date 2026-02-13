import { Component, input } from '@angular/core';
import { ReversedGeoLocationResp } from '../../api/geocoding/reversed-geo-location.resp';

@Component({
  selector: 'app-location-panel',
  imports: [],
  templateUrl: './location-panel.html',
  styleUrl: './location-panel.css',
})
export class LocationPanel {
  location = input.required<ReversedGeoLocationResp | undefined>();
  lngLat = input.required<{ lng: number, lat: number }>();
}
