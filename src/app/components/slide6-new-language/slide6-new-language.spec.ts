import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide6NewLanguage } from './slide6-new-language';

describe('Slide6NewLanguage', () => {
  let component: Slide6NewLanguage;
  let fixture: ComponentFixture<Slide6NewLanguage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide6NewLanguage],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide6NewLanguage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
