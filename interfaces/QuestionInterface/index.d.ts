interface Question {
  id: string;
  question: string;
  solutionS: ContentState[];
  algorithm: string;
  flowchart: string;
  category: string[];
  quiz: quizQuestion;
  number: number;
  difficulty: "easy" | "medium" | "hard";
  slug: string;
}
interface QuestionsRes {
  page: number;
  totalPages: number;
  questions: Question[];
}
interface QuestionSlug {
  slug: string;
  id: string;
}
interface QuestionRes {
  foundQuestion: Question;
  nextQuestion: string;
}
interface ContentState {
  language: string;
  content: Content[];
}
interface Content {
  index: number;
  text: { blocks: any; time: number; _id: string };
}

interface Category {
  categoryName: string;
  _id?: string;
}
interface SearchParams {
  search: string;
  category: string;
  difficulty: string;
}
