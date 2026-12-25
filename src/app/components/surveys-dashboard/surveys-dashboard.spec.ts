import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SurveysDashboard } from './surveys-dashboard';

describe('SurveysDashboard', () => {
  let component: SurveysDashboard;
  let fixture: ComponentFixture<SurveysDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveysDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(SurveysDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
