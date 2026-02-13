import { TestBed } from '@angular/core/testing';

import { GeocodingApi } from './geocoding-api';

describe('GeocodingApi', () => {
  let service: GeocodingApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeocodingApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
