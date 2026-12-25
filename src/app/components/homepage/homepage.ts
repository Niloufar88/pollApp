import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Hero } from '../hero/hero';
import { SurveysDashboard } from '../surveys-dashboard/surveys-dashboard';

@Component({
  imports: [Header, Hero, SurveysDashboard],
  selector: 'app-homepage',
  styleUrl: './homepage.scss',
  templateUrl: './homepage.html',
})
export class Homepage {}
