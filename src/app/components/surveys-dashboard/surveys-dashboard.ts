import { Component, inject } from '@angular/core';
import { EndingSoonSurveys } from '../ending-soon-surveys/ending-soon-surveys';
import { DisplayAllSurveys } from '../display-all-surveys/display-all-surveys';
import { Questionare } from '../../services/questionare';

@Component({
  imports: [EndingSoonSurveys, DisplayAllSurveys],
  selector: 'app-surveys-dashboard',
  styleUrl: './surveys-dashboard.scss',
  templateUrl: './surveys-dashboard.html',
})
export class SurveysDashboard {
  questionare = inject(Questionare);

  ngOnInit() {
    console.log(this.questionare.loadEndingSoonRows());
    // console.log(this.questionare.getDaysLeft('2026-12-31'));
    // console.log(this.questionare.getDaysLeft('2027-01-02'));
    // console.log(this.questionare.getEndText(5));
    // console.log(this.questionare.getEndText(0));
    // console.log(this.questionare.getEndText(1));
  }
}
