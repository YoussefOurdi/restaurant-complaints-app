import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Slide7Practice } from './slide7-practice';

describe('Slide7Practice', () => {
  let component: Slide7Practice;
  let fixture: ComponentFixture<Slide7Practice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Slide7Practice],
    }).compileComponents();

    fixture = TestBed.createComponent(Slide7Practice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
