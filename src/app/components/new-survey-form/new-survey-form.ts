import { Component } from '@angular/core';
import { SurveyQuestions } from '../survey-questions/survey-questions';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [SurveyQuestions, ReactiveFormsModule],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  surveyFormGroup = new FormGroup({
    surveyName: new FormControl(''),
    surveyDescription: new FormControl(''),
    serveyEndDate: new FormControl(''),
  });

  onSubmit() {
    console.log(this.surveyFormGroup.get('surveyName')?.value);
  }

  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }
}
