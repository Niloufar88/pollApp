import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurveyPublish } from './survey-publish';

describe('SurveyPublish', () => {
  let component: SurveyPublish;
  let fixture: ComponentFixture<SurveyPublish>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyPublish],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveyPublish);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
