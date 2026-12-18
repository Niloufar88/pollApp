export interface SurveyQuestionary {
  id?: number | string;
  name: string;
  endDate?: string;
  category: string;
  description?: string;
  questions: Question[];
}

// export interface Answer {
//   id: number;
//   text: string;
// }

export interface Question {
  // id: number;
  allowMultipleAnswers: boolean;
  questionText: string;
  answers: string[];
}
