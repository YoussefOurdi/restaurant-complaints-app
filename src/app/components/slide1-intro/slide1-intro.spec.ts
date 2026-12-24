import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide1Intro } from './slide1-intro';

describe('Slide1Intro', () => {
  let component: Slide1Intro;
  let fixture: ComponentFixture<Slide1Intro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide1Intro],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide1Intro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
