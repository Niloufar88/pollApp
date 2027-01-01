import { Service, inject, signal } from '@angular/core';

import { Question, SurveyQuestionary } from '../interfaces/survey-questionary';
import { Supabase } from '../supabase';
import { SurveyDates } from './survey-dates';

@Service()
export class Questionare {
  supabaseService = inject(Supabase);
  surveyDatesService = inject(SurveyDates);

  surveys = signal<SurveyQuestionary[]>([]);

  addSurvey(survey: SurveyQuestionary) {
    survey.id = Date.now();
    this.surveys.update((list) => [...list, survey]);
  }

  createSurveyRow(survey: SurveyQuestionary) {
    return {
      survey_name: survey.surveyName,
      survey_description: survey.surveyDescription || null,
      survey_end_date: this.surveyDatesService.convertDate(survey.surveyEndDate),
      survey_category: survey.surveyCategory,
    };
  }

  async saveSurvey(survey: SurveyQuestionary) {
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .insert(this.createSurveyRow(survey))
      .select()
      .single();
    if (error) {
      console.log('error on save the survey', error);
      return null;
    }
    return data;
  }

  createQuestionRows(surveyId: number, questions: Question[]) {
    const rows = [];
    for (let i = 0; i < questions.length; i++) {
      rows.push({
        survey_id: surveyId,
        question_text: questions[i].questionText,
        allow_multiple_answers: questions[i].allowMultipleAnswers,
        position: i + 1,
      });
    }
    return rows;
  }

  async saveQuestions(surveyId: number, questions: Question[]) {
    const rows = this.createQuestionRows(surveyId, questions);
    const { data, error } = await this.supabaseService.supabase
      .from('questions')
      .insert(rows)
      .select();
    if (error) {
      console.log('error on saving questions', error);
      return null;
    }
    return data;
  }

  createAnswerRows(questionId: number, answers: string[]) {
    const rows = [];
    for (let i = 0; i < answers.length; i++) {
      rows.push({
        question_id: questionId,
        answer_text: answers[i],
        position: i + 1,
      });
    }
    return rows;
  }

  async saveAnswers(questionId: number, answers: string[]) {
    const rows = this.createAnswerRows(questionId, answers);
    const { data, error } = await this.supabaseService.supabase
      .from('answers')
      .insert(rows)
      .select();
    if (error) {
      console.log('error on saving answers', error);
      return null;
    }
    return data;
  }

  async saveAnswersForAllQuestions(savedQuestions: any[], questions: Question[]) {
    for (let i = 0; i < questions.length; i++) {
      const savedQuestion = savedQuestions.find((q) => q.position === i + 1);
      const savedAnswers = await this.saveAnswers(savedQuestion.id, questions[i].answers);
      if (!savedAnswers) return false;
    }
    return true;
  }

  async saveCompleteSurvey(survey: SurveyQuestionary) {
    const savedSurvey = await this.saveSurvey(survey);
    if (!savedSurvey) return false;
    const savedQuestions = await this.saveQuestions(savedSurvey.id, survey.questions);
    if (!savedQuestions) return false;
    return await this.saveAnswersForAllQuestions(savedQuestions, survey.questions);
  }

  async loadLatestSurveyRow() {
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error) {
      console.log('error on loading survey', error);
      return null;
    }
    return data;
  }

  async loadQuestionRows(surveyId: number) {
    const { data, error } = await this.supabaseService.supabase
      .from('questions')
      .select('*')
      .eq('survey_id', surveyId)
      .order('position', { ascending: true });

    if (error) {
      console.log('error on loading questions', error);
      return null;
    }
    return data;
  }

  async loadAnswerRows(questionId: number) {
    const { data, error } = await this.supabaseService.supabase
      .from('answers')
      .select('*')
      .eq('question_id', questionId)
      .order('position', { ascending: true });

    if (error) {
      console.log('error on loading answers', error);
      return null;
    }
    return data;
  }

  createQuestionFromRows(questionRow: any, answerRows: any[]): Question {
    const answers: string[] = [];

    for (const answerRow of answerRows) {
      answers.push(answerRow.answer_text);
    }

    return {
      questionText: questionRow.question_text,
      allowMultipleAnswers: questionRow.allow_multiple_answers,
      answers: answers,
    };
  }

  async loadQuestions(surveyId: number) {
    const questionRows = await this.loadQuestionRows(surveyId);
    if (!questionRows) return null;

    const questions: Question[] = [];
    for (const questionRow of questionRows) {
      const answerRows = await this.loadAnswerRows(questionRow.id);
      if (!answerRows) return null;

      const question = this.createQuestionFromRows(questionRow, answerRows);
      questions.push(question);
    }

    return questions;
  }

  async loadEndingSoonRows() {
    const today = this.surveyDatesService.getToday();
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .gte('survey_end_date', today)
      .order('survey_end_date', { ascending: true })
      .limit(3);

    if (error) {
      console.log('error on loading ending soon surveys', error);
      return null;
    }
    return data;
  }

  createSurveyFromRow(surveyRow: any, questions: Question[]): SurveyQuestionary {
    return {
      id: surveyRow.id,
      surveyName: surveyRow.survey_name,
      surveyEndDate: this.surveyDatesService.formatDate(surveyRow.survey_end_date),
      surveyCategory: surveyRow.survey_category,
      surveyDescription: surveyRow.survey_description || '',
      questions: questions,
    };
  }

  async loadLatestSurvey() {
    const surveyRow = await this.loadLatestSurveyRow();
    if (!surveyRow) return null;
    const questions = await this.loadQuestions(surveyRow.id);
    if (!questions) return null;
    return this.createSurveyFromRow(surveyRow, questions);
  }

  async loadAllSurveyRows() {
    const { data, error } = await this.supabaseService.supabase
      .from('surveys')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log('error on loading all surveys', error);
      return null;
    }
    return data;
  }
}
