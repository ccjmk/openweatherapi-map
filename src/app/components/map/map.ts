import { afterRenderEffect, Component, effect, ElementRef, input, OnDestroy, output, untracked, viewChild } from '@angular/core';
import { Map as MapLibreGl, LngLat } from 'maplibre-gl';
import { LayerOptions } from '../../domain/layer-options';
import { environment } from '../../../environments/environment';
import { getApiLayer } from '../../api/get-api-layer';

@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map implements OnDestroy {
  lngLat = input.required<LngLat>();
  zoom = input.required<number>();
  offset = input.required<number>();
  layer = input.required<LayerOptions | undefined>();

  lngLatChanged = output<LngLat>();

  mapRef = viewChild.required<ElementRef>('map');
  map?: MapLibreGl;

  // TODO move to inject token
  private _apiKey: string = environment.API_KEY;
  private _weatherLayers = [
    'temp_new',
    'pressure_new',
    'wind_new',
    'precipitation_new',
    'clouds_new',
  ] as const;

  constructor() {
    afterRenderEffect(() => {
      this.map = new MapLibreGl({
        container: this.mapRef().nativeElement,
        center: untracked(this.lngLat),
        zoom: untracked(this.zoom),
        style: "https://tiles.openfreemap.org/styles/dark",
        // hash: true,
      });

      this.map.on('click', (e) => {
        this.lngLatChanged.emit(e.lngLat);
      });

      this.map.on('load', () => {
        this._weatherLayers.forEach(layerName => {
          this.map?.addSource(layerName, {
            type: 'raster',
            tiles: [
              `https://tile.openweathermap.org/map/${layerName}/{z}/{x}/{y}.png?appid=${this._apiKey}`
            ],
            // tileSize: 512
          });

          this.map?.addLayer({
            id: `${layerName}-layer`,
            type: 'raster',
            source: layerName,
            layout: {
              visibility: 'none'
            },
            paint: {
              'raster-opacity': 0.8
            }
          });
        });
      })
    });

    effect(() => {
      const longLat = this.lngLat();
      // consider putting this on the query params and using the hash option of the map
      if (this.map) {
        this.map.setCenter(longLat);
      }
    });

    effect(() => {
      if (this.offset() > 0) {
        this.switchWeatherLayer(undefined);
      } else {
        this.switchWeatherLayer(this.layer())
      }
    })
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = undefined;
  }

  switchWeatherLayer(layer: LayerOptions | undefined) {
    const apiLayer = getApiLayer(layer);

    this._weatherLayers.forEach(name => {
      this.map?.setLayoutProperty(
        `${name}-layer`,
        'visibility',
        name === apiLayer ? 'visible' : 'none'
      );
    });
  }
}
