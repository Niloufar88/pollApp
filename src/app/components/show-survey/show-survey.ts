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
}
