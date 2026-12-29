export type TopicSummary = {
  id: string;
  subject: string;
  title: string;
  titleMy: string;
  grade: string;
};

export type GlossaryItem = {
  term: string;
  meaningMy: string;
  definition: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  explainMy: string;
};

export type Lesson = {
  source: string;
  matchedTopicId: string | null;
  title: string;
  titleMy: string;
  subject: string;
  passage: string;
  explanationMy: string;
  glossary: GlossaryItem[];
  quiz: QuizQuestion[];
  note: string;
};

export type HistoryRow = {
  id: string;
  topicId: string | null;
  title: string;
  subject: string;
  score: number;
  total: number;
  missed: string[];
  at: string;
};

export type WeakTopic = {
  topicId: string | null;
  title: string;
  subject: string;
  attempts: number;
  average: number;
  lastScore: number;
  lastTotal: number;
  lastAt: string;
  weak: boolean;
};

export type Progress = {
  studentName: string;
  history: HistoryRow[];
  weakTopics: WeakTopic[];
};

export type QuizResult = {
  score: number;
  total: number;
  results: Array<{
    id: string;
    chosen: number | null;
    answer: number;
    correct: boolean;
    explainMy: string;
  }>;
  weakTopics: WeakTopic[];
};
