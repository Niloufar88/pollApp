import { Component, inject, OnInit, signal } from '@angular/core';
import { Questionare } from '../../services/questionare';
import { SurveyDates } from '../../services/survey-dates';

@Component({
  imports: [],
  selector: 'app-ending-soon-surveys',
  styleUrl: './ending-soon-surveys.scss',
  templateUrl: './ending-soon-surveys.html',
})
export class EndingSoonSurveys implements OnInit {
  questionare = inject(Questionare);
  surveyDatesService = inject(SurveyDates);

  surveys = signal<any[]>([]);

  async ngOnInit() {
    const rows = await this.questionare.loadEndingSoonRows();
    if (rows) this.surveys.set(rows);

    console.log(this.surveyDatesService.formatDate('2027-01-02'));
  }
}
