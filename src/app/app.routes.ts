import { Routes } from '@angular/router';
import { NewSurvey } from './components/new-survey/new-survey';
import { Homepage } from './components/homepage/homepage';
import { SurveyView } from './components/survey-view/survey-view';

export const routes: Routes = [
  { path: '', component: Homepage },
  {
    path: 'create-new-survey',
    component: NewSurvey,
  },
  { path: 'survey-view', component: SurveyView },
];
