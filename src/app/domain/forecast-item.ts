import { Clouds } from "./clouds";
import { MainWeather } from "./main-weather";
import { Weather } from "./weather";
import { Wind } from "./wind";

export interface ForecastItem {
    dt: number;
    main: MainWeather;
    weather: Weather[];
    clouds: Clouds;
    wind: Wind;
    visibility: number;
    pop: number; // probability of precipitation 0-1
    rain?: {
        "3h": number;
    };
    sys: {
        pod: string; // "d" | "n"
    };
    dt_txt: string;
}