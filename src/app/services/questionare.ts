import { Service, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Question, SurveyQuestionary } from '../interfaces/survey-questionary';
import { Supabase } from '../supabase';

@Service()
export class Questionare {
  router = inject(Router);
  supabaseService = inject(Supabase);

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

  convertDate(date: string | undefined) {
    if (!date) return null;
    const parts = date?.split('.');
    const day = parts[0];
    const month = parts[1];
    const year = parts[2];

    return year + '-' + month + '-' + day;
  }

  createSurveyRow(survey: SurveyQuestionary) {
    return {
      survey_name: survey.surveyName,
      survey_description: survey.surveyDescription || null,
      survey_end_date: this.convertDate(survey.surveyEndDate),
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
}
