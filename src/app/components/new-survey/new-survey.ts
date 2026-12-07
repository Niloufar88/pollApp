import { Component } from '@angular/core';
import { NewSurveyForm } from '../new-survey-form/new-survey-form';
import { NewSurveyHeader } from '../new-survey-header/new-survey-header';
import { SurveyPublish } from '../survey-publish/survey-publish';

@Component({
  imports: [NewSurveyForm, NewSurveyHeader, SurveyPublish],
  selector: 'app-new-survey',
  styleUrl: './new-survey.scss',
  templateUrl: './new-survey.html',
})
export class NewSurvey {}
