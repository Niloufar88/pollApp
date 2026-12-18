import { Service, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SurveyQuestionary } from '../interfaces/survey-questionary';

@Service()
export class Questionare {
  router = inject(Router);

  surveys = signal<SurveyQuestionary[]>([]);

  surveyData = signal<SurveyQuestionary>({
    id: 0,
    surveyName: 'n/a',
    surveyEndDate: 'n/a',
    surveyCategory: 'n/a',
    surveyDescription: 'n/a',
    questions: [],
  });

  addSurvey(survey: SurveyQuestionary) {
    survey.id = Date.now();
    this.surveys.update((list) => [...list, survey]);
  }
}
