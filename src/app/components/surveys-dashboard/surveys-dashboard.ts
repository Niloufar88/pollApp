import { Component, inject } from '@angular/core';
import { EndingSoonSurveys } from '../ending-soon-surveys/ending-soon-surveys';
import { DisplayAllSurveys } from '../display-all-surveys/display-all-surveys';
import { Questionare } from '../../services/questionare';
import { SurveyDates } from '../../services/survey-dates';

@Component({
  imports: [EndingSoonSurveys, DisplayAllSurveys],
  selector: 'app-surveys-dashboard',
  styleUrl: './surveys-dashboard.scss',
  templateUrl: './surveys-dashboard.html',
})
export class SurveysDashboard {
  questionare = inject(Questionare);
  surveyDatesService = inject(SurveyDates);

  ngOnInit() {
    console.log(this.questionare.loadEndingSoonRows());
  }
}
