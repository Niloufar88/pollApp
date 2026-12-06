import { Routes } from '@angular/router';
import { NewSurvey } from './components/new-survey/new-survey';
import { Homepage } from './components/homepage/homepage';

export const routes: Routes = [
  { path: '', component: Homepage },
  {
    path: 'new-survey',
    component: NewSurvey,
  },
];
