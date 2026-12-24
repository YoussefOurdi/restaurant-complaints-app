import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide4VideoQuiz } from './slide4-video-quiz';

describe('Slide4VideoQuiz', () => {
  let component: Slide4VideoQuiz;
  let fixture: ComponentFixture<Slide4VideoQuiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide4VideoQuiz],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide4VideoQuiz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
