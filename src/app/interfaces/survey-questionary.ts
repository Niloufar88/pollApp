export interface SurveyQuestionary {
  id?: number | string;
  name: string;
  endDate?: string;
  category: string;
  description?: string;
  questions: Question[];
}

interface Answer {
  id: number;
  text: string;
}

interface Question {
  id: number;
  questionText: string;
  answers: Answer[];
}
