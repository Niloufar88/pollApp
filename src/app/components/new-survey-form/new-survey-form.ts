import { Component, inject } from '@angular/core';
import { SurveyQuestions } from '../survey-questions/survey-questions';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilderService } from '../../services/form-builder';
import { Questionare } from '../../services/questionare';
import { Question, SurveyQuestionary } from '../../interfaces/survey-questionary';

@Component({
  imports: [SurveyQuestions, ReactiveFormsModule],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  formular = inject(FormBuilderService);

  questionare = inject(Questionare);

  onSubmit() {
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

    this.questionare.addSurvey(survey);
    console.log(this.questionare.surveys());
  }

  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }
}
