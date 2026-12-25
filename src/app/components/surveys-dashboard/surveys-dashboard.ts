import { Component } from '@angular/core';
import { EndingSoonSurveys } from '../ending-soon-surveys/ending-soon-surveys';
import { DisplayAllSurveys } from '../display-all-surveys/display-all-surveys';

@Component({
  imports: [EndingSoonSurveys, DisplayAllSurveys],
  selector: 'app-surveys-dashboard',
  styleUrl: './surveys-dashboard.scss',
  templateUrl: './surveys-dashboard.html',
})
export class SurveysDashboard {}
