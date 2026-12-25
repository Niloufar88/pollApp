import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DisplayAllSurveys } from './display-all-surveys';

describe('DisplayAllSurveys', () => {
  let component: DisplayAllSurveys;
  let fixture: ComponentFixture<DisplayAllSurveys>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayAllSurveys],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayAllSurveys);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
