import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide3VideoQuiz } from './slide3-video-quiz';

describe('Slide3VideoQuiz', () => {
  let component: Slide3VideoQuiz;
  let fixture: ComponentFixture<Slide3VideoQuiz>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide3VideoQuiz],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide3VideoQuiz);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
