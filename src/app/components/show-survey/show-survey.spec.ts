import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShowSurvey } from './show-survey';

describe('ShowSurvey', () => {
  let component: ShowSurvey;
  let fixture: ComponentFixture<ShowSurvey>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowSurvey],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowSurvey);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
