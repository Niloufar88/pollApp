import { Component } from '@angular/core';
import { SurveyQuestions } from '../survey-questions/survey-questions';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [SurveyQuestions, ReactiveFormsModule],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  surveyFormGroup = new FormGroup({
    surveyName: new FormControl('', { validators: [Validators.required] }),
    surveyDescription: new FormControl(''),
    surveyEndDate: new FormControl('', {
      validators: [Validators.pattern(/^(\d{2})\.(\d{2})\.(\d{4})$/)],
    }),
    surveyCategory: new FormControl('', { validators: [Validators.required] }),
  });

  onSubmit() {
    console.log(this.surveyFormGroup.value);
  }

  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }
}
