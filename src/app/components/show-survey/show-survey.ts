import { Component, inject, signal, OnInit } from '@angular/core';
import { Questionare } from '../../services/questionare';
import { SurveyQuestionary } from '../../interfaces/survey-questionary';

@Component({
  imports: [],
  selector: 'app-show-survey',
  styleUrl: './show-survey.scss',
  templateUrl: './show-survey.html',
})
export class ShowSurvey implements OnInit {
  questionare = inject(Questionare);
  alphabets = ['A', 'B', 'C', 'D', 'E', 'F'];

  loadedSurvey = signal<SurveyQuestionary | null>(null);

  get survey() {
    const list = this.questionare.surveys();
    return list[list.length - 1];
  }

  async ngOnInit() {
    const survey = await this.questionare.loadLatestSurvey();
    this.loadedSurvey.set(survey);
  }
}
