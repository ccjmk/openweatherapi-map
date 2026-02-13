import { TestBed } from '@angular/core/testing';

import { ForecastApi } from './forecast-api';

describe('ForecastApi', () => {
  let service: ForecastApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForecastApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
