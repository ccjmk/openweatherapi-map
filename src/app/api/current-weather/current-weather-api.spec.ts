import { TestBed } from '@angular/core/testing';

import { CurrentWeatherApi } from './current-weather-api';

describe('CurrentWeatherApi', () => {
  let service: CurrentWeatherApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentWeatherApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
