import { Component, inject } from '@angular/core';
import { Questionare } from '../../services/questionare';

@Component({
  imports: [],
  selector: 'app-show-survey',
  styleUrl: './show-survey.scss',
  templateUrl: './show-survey.html',
})
export class ShowSurvey {
  questionare = inject(Questionare);

  alphabets = ['A', 'B', 'C', 'D', 'E', 'F'];

  get survey() {
    const list = this.questionare.surveys();
    return list[list.length - 1];
  }

  async ngOnInit() {
    const surveyRow = await this.questionare.loadLatestSurveyRow();
    const questionRows = await this.questionare.loadQuestionRows(surveyRow!.id);
    const answerRows = await this.questionare.loadAnswerRows(questionRows![1].id);
    console.log(this.questionare.createQuestionFromRows(questionRows![1], answerRows!));
  }
}
