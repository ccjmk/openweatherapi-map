import { LayerOptions } from "../domain/layer-options";

export function getApiLayer(opt: LayerOptions | undefined) {
    switch (opt) {
        case LayerOptions.TEMP: return 'temp_new'
        case LayerOptions.PRESSURE: return 'pressure_new'
        case LayerOptions.WIND: return 'wind_new'
        case LayerOptions.PRECIP: return 'precipitation_new'
        case LayerOptions.CLOUDS: return 'clouds_new'
        default: return undefined
    }
}