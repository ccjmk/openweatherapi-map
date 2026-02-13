import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayerSelector } from './layer-selector';

describe('LayerSelector', () => {
  let component: LayerSelector;
  let fixture: ComponentFixture<LayerSelector>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LayerSelector]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LayerSelector);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
