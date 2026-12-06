import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-new-survey-form',
  styleUrl: './new-survey-form.scss',
  templateUrl: './new-survey-form.html',
})
export class NewSurveyForm {
  // isDropdownOpen: boolean = false;
  selectedCategory: string = '';

  selectedCategoryText(event: any) {
    this.selectedCategory = event.target.value;
  }
}
