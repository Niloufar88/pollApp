import { Service, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SurveyQuestionary } from '../interfaces/survey-questionary';

@Service()
export class Questionare {
  router = inject(Router);

  surveyForm = signal<SurveyQuestionary[]>([]);

  surveyData = signal<SurveyQuestionary>({
    id: 0,
    name: 'n/a',
    endDate: 'n/a',
    category: 'n/a',
    description: 'n/a',
    questions: [],
  });
}
