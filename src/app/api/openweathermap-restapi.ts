import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { environment } from "../../environments/environment";

export abstract class OpenWeatherMapRestApi {
    protected http = inject(HttpClient);

    // TODO move to inject token
    private _apiKey: string = environment.API_KEY;

    protected DEFAULT_UNITS = "metric" as const;

    get baseUrl(): string {
        return 'https://api.openweathermap.org';
    }

    get apiKey(): string {
        return this._apiKey;
    }
}