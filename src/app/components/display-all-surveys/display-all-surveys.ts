import { Component, computed, inject, OnInit, signal } from '@angular/core';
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
  statusFilter = signal<'all' | 'active' | 'passed'>('all');

  visibleSurveys = computed(() => {
    const filter = this.statusFilter();
    const allSurveys = this.surveys();
    if (filter === 'active')
      return allSurveys.filter((survey) =>
        this.surveyDatesService.isSurveyActive(survey.survey_end_date),
      );
    if (filter === 'passed')
      return allSurveys.filter(
        (survey) => !this.surveyDatesService.isSurveyActive(survey.survey_end_date),
      );

    return allSurveys;
  });

  async ngOnInit() {
    const rows = await this.questionare.loadAllSurveyRows();
    if (rows) this.surveys.set(rows);
    console.log('alle:', this.visibleSurveys().length);
    this.statusFilter.set('active');
    console.log('aktiv:', this.visibleSurveys().length);
    this.statusFilter.set('passed');
    console.log('abgelaufen:', this.visibleSurveys().length);
  }

  async displayEndingSoonSurveys() {
    const rows = await this.questionare.loadEndingSoonRows();
    if (rows) this.surveys.set(rows);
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
  }
}
