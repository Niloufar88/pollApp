export interface SurveyQuestionary {
  id: number;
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
