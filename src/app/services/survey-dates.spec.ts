import { TestBed } from '@angular/core/testing';
import { SurveyDates } from './survey-dates';

describe('SurveyDates', () => {
  let service: SurveyDates;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SurveyDates);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
