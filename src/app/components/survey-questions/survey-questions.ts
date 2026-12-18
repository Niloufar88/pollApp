import { Component, inject } from '@angular/core';
import { FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { Question } from '../../interfaces/survey-questionary';
import { FormBuilderService } from '../../services/form-builder';

@Component({
  imports: [ReactiveFormsModule],

  selector: 'app-survey-questions',
  styleUrl: './survey-questions.scss',
  templateUrl: './survey-questions.html',
})
export class SurveyQuestions {
  alphabets = ['A', 'B', 'C', 'D', 'E', 'F'];

  formService = inject(FormBuilderService);

  get questions(): FormArray {
    return this.formService.surveyForm.get('questions') as FormArray;
  }

  getAnswers(qIndex: number): FormArray {
    return this.questions.at(qIndex).get('answers') as FormArray;
  }

  addNextQuestion() {
    return this.questions.push(this.formService.createQuestionGroup());
  }

  deleteQuestion(qIndex: number) {
    if (this.questions.length > 1) return this.questions.removeAt(qIndex);
    // if (this.questions.length === 1) this.resetQuestionInputs();
  }

  // resetQuestionInputs() {
  //   this.questions.setValue({
  //     questionText: '',
  //     allowMultipleAnswers: false,
  //     answers: ['', ''],
  //   });
  // }

  addAnswerInput(qIndex: number) {
    const answers = this.getAnswers(qIndex);
    if (answers.length < 6) answers.push(this.formService.createAnswerControl());
  }

  deleteAnswer(qIndex: number, aIndex: number) {
    const answers = this.getAnswers(qIndex);
    if (answers.length > 2) answers.removeAt(aIndex);
    // else if (answers.length === 2) answers.get('aIndex')?.setValue('');
  }
}
