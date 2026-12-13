import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, FormGroup } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-survey-questions',
  styleUrl: './survey-questions.scss',
  templateUrl: './survey-questions.html',
})
export class SurveyQuestions {
  alphabet = ['A', 'B', 'C', 'D', 'E', 'F'];
}
