import { Component, inject } from '@angular/core';
import { SurveyQuestions } from '../survey-questions/survey-questions';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FormBuilderService } from '../../services/form-builder';

@Component({
  imports: [SurveyQuestions, ReactiveFormsModule],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  formular = inject(FormBuilderService);

  // surveyFormBuilder = this.formular.formBuilder.group({
  //   surveyName: ['', [Validators.required]],
  //   surveyDescription: [''],
  //   surveyEndDate: ['', [Validators.pattern(/^(\d{2})\.(\d{2})\.(\d{4})$/)]],
  //   surveyCategory: ['', [Validators.required]],
  // });

  onSubmit() {
    console.log(this.formular.surveyForm.value);
  }

  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }
}
