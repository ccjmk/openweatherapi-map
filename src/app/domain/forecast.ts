import { City } from "./city";
import { ForecastItem } from "./forecast-item";

export interface Forecast {
    cnt: number;
    list: ForecastItem[];
    city: City;
}