import { Component, inject } from '@angular/core';
import { SurveyQuestions } from '../survey-questions/survey-questions';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilderService } from '../../services/form-builder';
import { Questionare } from '../../services/questionare';
import { Question, SurveyQuestionary } from '../../interfaces/survey-questionary';
import { Router } from '@angular/router';
import { Supabase } from '../../supabase';

@Component({
  imports: [SurveyQuestions, ReactiveFormsModule],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  formular = inject(FormBuilderService);
  router = inject(Router);
  supabaseService = inject(Supabase);
  questionare = inject(Questionare);

  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }

  getQuestionsFromForm(): Question[] {
    const formValue = this.formular.surveyForm.getRawValue();
    const questions: Question[] = [];

    for (const q of formValue.questions) {
      questions.push({
        questionText: q['questionText'] || '',
        allowMultipleAnswers: q['allowMultipleAnswers'] || false,
        answers: q['answers'],
      });
    }

    return questions;
  }

  createSurveyFromForm(): SurveyQuestionary {
    const formValue = this.formular.surveyForm.getRawValue();
    const questions = this.getQuestionsFromForm();

    const survey: SurveyQuestionary = {
      surveyName: formValue.surveyName || '',
      surveyEndDate: formValue.surveyEndDate || '',
      surveyCategory: formValue.surveyCategory || '',
      surveyDescription: formValue.surveyDescription || '',
      questions: questions,
    };

    return survey;
  }

  finishSubmit() {
    const survey = this.createSurveyFromForm();
    this.questionare.addSurvey(survey);
    this.formular.resetForm();
    this.selectedCategory = '';
    this.router.navigate(['/survey-view']);
  }

  isFormValid(): boolean {
    const form = this.formular.surveyForm;

    if (form.invalid) form.markAllAsTouched();

    return form.valid;
  }

  async onSubmit() {
    const form = this.formular.surveyForm;
    if (form.invalid) return form.markAllAsTouched();

    const formValue = form.getRawValue();

    const questions: Question[] = [];
    for (const q of formValue.questions) {
      questions.push({
        questionText: q['questionText'] || '',
        allowMultipleAnswers: q['allowMultipleAnswers'] || false,
        answers: q['answers'],
      });
    }

    const survey: SurveyQuestionary = {
      surveyName: formValue.surveyName || '',
      surveyEndDate: formValue.surveyEndDate || '',
      surveyCategory: formValue.surveyCategory || '',
      surveyDescription: formValue.surveyDescription || '',
      questions: questions,
    };

    const saved = await this.questionare.saveCompleteSurvey(survey);
    if (!saved) {
      console.log('the Survey cannot be saved!');
      return;
    }

    this.questionare.addSurvey(survey);
    this.formular.resetForm();
    this.selectedCategory = '';
    this.router.navigate(['/survey-view']);
  }
}
