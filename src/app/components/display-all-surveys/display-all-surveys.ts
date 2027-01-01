import { Component, inject, OnInit, signal } from '@angular/core';
import { Questionare } from '../../services/questionare';
import { Supabase } from '../../supabase';
import { SurveyDates } from '../../services/survey-dates';

@Component({
  imports: [],
  selector: 'app-display-all-surveys',
  styleUrl: './display-all-surveys.scss',
  templateUrl: './display-all-surveys.html',
})
export class DisplayAllSurveys implements OnInit {
  questionare = inject(Questionare);
  surveyDatesService = inject(SurveyDates);
  supabaseService = inject(Supabase);

  surveys = signal<any[]>([]);

  active = true;
  passed = false;

  async ngOnInit() {
    this.active = true;
    this.passed = true;
    const rows = await this.loadBasedOnAllCategory();
    if (rows) this.surveys.set(rows);
  }

  async loadBasedOnAllCategory() {
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .order('survey_category', { ascending: true });

    if (error) {
      console.log('error on loading surveys based on category', error);
      return;
    }
    return data;
  }

  async displayEndingSoonSurveys() {
    const rows = await this.questionare.loadEndingSoonRows();
    if (rows) this.surveys.set(rows);
    this.passed = false;
    this.active = true;
  }

  async loadPassedSurveys() {
    const today = this.surveyDatesService.getToday();
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .lt('survey_end_date', today)
      .order('survey_end_date', { ascending: true });

    if (error) {
      console.log('error on loading surveys based on category', error);
      return;
    }
    return data;
  }

  async displayPassedSurveys() {
    const rows = await this.loadPassedSurveys();
    if (rows) this.surveys.set(rows);
    this.passed = true;
    this.active = false;
  }
}
