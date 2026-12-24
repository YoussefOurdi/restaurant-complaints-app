import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide2Warmup } from './slide2-warmup';

describe('Slide2Warmup', () => {
  let component: Slide2Warmup;
  let fixture: ComponentFixture<Slide2Warmup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide2Warmup],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide2Warmup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
