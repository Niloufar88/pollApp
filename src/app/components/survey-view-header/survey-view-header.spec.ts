import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurveyViewHeader } from './survey-view-header';

describe('SurveyViewHeader', () => {
  let component: SurveyViewHeader;
  let fixture: ComponentFixture<SurveyViewHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyViewHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyViewHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
