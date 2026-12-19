import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurveyViewResults } from './survey-view-results';

describe('SurveyViewResults', () => {
  let component: SurveyViewResults;
  let fixture: ComponentFixture<SurveyViewResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyViewResults],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyViewResults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
