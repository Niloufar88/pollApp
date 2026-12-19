import { Component } from '@angular/core';
import { ShowSurvey } from '../show-survey/show-survey';
import { SurveyViewHeader } from '../survey-view-header/survey-view-header';
import { SurveyViewResults } from '../survey-view-results/survey-view-results';

@Component({
  imports: [ShowSurvey, SurveyViewHeader, SurveyViewResults],
  selector: 'app-survey-view',
  styleUrl: './survey-view.scss',
  templateUrl: './survey-view.html',
})
export class SurveyView {}
