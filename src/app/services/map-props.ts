import { LngLat } from "maplibre-gl";
import { LayerOptions } from "../domain/layer-options";

export interface MapProps {
    lngLat: LngLat;
    timeOffset: number;
    zoom: number;
    layer?: LayerOptions;
};

export const DEFAULT_MAP_PROPS: MapProps = {
    lngLat: new LngLat(2.19, 41.39), // barcelona
    timeOffset: 0,
    zoom: 10,
};