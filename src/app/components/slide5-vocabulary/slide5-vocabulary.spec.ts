import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide5Vocabulary } from './slide5-vocabulary';

describe('Slide5Vocabulary', () => {
  let component: Slide5Vocabulary;
  let fixture: ComponentFixture<Slide5Vocabulary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide5Vocabulary],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide5Vocabulary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
