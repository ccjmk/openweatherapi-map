import { Component, input, output } from '@angular/core';
import { LayerOptions } from '../../domain/layer-options';

@Component({
  selector: 'app-layer-selector',
  imports: [],
  templateUrl: './layer-selector.html',
  styleUrl: './layer-selector.css',
})
export class LayerSelector {
  offset = input.required<number>();
  layer = input.required<LayerOptions | undefined>();

  layerChanged = output<LayerOptions>();

  protected options = Object.values(LayerOptions);
}
