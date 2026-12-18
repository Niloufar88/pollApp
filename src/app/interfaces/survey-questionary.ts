export interface SurveyQuestionary {
  id?: number | string;
  surveyName: string;
  surveyEndDate?: string;
  surveyCategory: string;
  surveyDescription?: string;
  questions: Question[];
}

export interface Question {
  questionText: string;
  allowMultipleAnswers: boolean;
  answers: string[];
}
