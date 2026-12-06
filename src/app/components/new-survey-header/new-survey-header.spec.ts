import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewSurveyHeader } from './new-survey-header';

describe('NewSurveyHeader', () => {
  let component: NewSurveyHeader;
  let fixture: ComponentFixture<NewSurveyHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewSurveyHeader],
    }).compileComponents();

    fixture = TestBed.createComponent(NewSurveyHeader);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
