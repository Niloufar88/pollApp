import { Question } from './../interfaces/survey-questionary';
import { Service, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Service()
export class FormBuilderService {
  formBuilder = inject(FormBuilder);

  surveyForm = this.formBuilder.group({
    surveyName: ['', [Validators.required]],
    surveyDescription: [''],
    surveyEndDate: ['', [Validators.pattern(/^(\d{2})\.(\d{2})\.(\d{4})$/)]],
    surveyCategory: ['', [Validators.required]],
    questions: this.formBuilder.array([this.createQuestionGroup()]),
  });

  createQuestionGroup(): FormGroup {
    return this.formBuilder.group({
      questionText: ['', [Validators.required]],
      allowMultipleAnswers: [false],
      answers: this.formBuilder.array([
        this.formBuilder.control('', [Validators.required]),
        this.formBuilder.control('', [Validators.required]),
      ]),
    });
  }

  createAnswerControl() {
    return this.formBuilder.control('', [Validators.required]);
  }

  resetForm() {
    this.surveyForm.reset({
      surveyName: '',
      surveyDescription: '',
      surveyEndDate: '',
      surveyCategory: '',
    });

    this.surveyForm.controls.questions.clear();
    this.surveyForm.controls.questions.push(this.createQuestionGroup());
  }
}
