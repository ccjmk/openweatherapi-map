import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { DEFAULT_MAP_PROPS, MapProps } from './map-props';
import { LayerOptions } from '../domain/layer-options';

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private _mapProps = signal<MapProps>(DEFAULT_MAP_PROPS);
  mapProps = this._mapProps.asReadonly();

  setLngLat(lngLat: MapProps['lngLat']) {
    this._mapProps.update(props => ({
      ...props,
      lngLat,
    }));
  }

  setTimeOffset(timeOffset: number) {
    this._mapProps.update(props => ({
      ...props,
      timeOffset,
    }));
  }

  setLayer(layer: LayerOptions) {
    this._mapProps.update(props => ({
      ...props,
      layer,
    }));
  }
}


