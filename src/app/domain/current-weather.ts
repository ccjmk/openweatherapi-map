import { Clouds } from "./clouds";
import { Coord } from "./coord";
import { MainWeather } from "./main-weather";
import { Weather } from "./weather";
import { Wind } from "./wind";

export interface CurrentWeather {
    coord: Coord;
    weather: Array<Weather>;
    main: MainWeather;
    visibility?: number; // in m, max 10km
    wind?: Wind;
    clouds?: Clouds,
    rain?: {
        "1h"?: number;
    };
    snow?: {
        "1h"?: number;
    };
    sys: {
        sunrise?: number;
        sunset?: number;
    };
    timezone?: number;
}