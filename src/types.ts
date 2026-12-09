export type UserRole = 'student' | 'teacher';

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  fullName: string;
  role: UserRole;
  className: string;
  createdAt: string;
}

export interface DailyWisdom {
  id: string;
  ayahArabic?: string;
  ayahText: string;
  ayahSource: string;
  hadithText: string;
  hadithSource: string;
  childLesson: string;
  theme: string;
}

export interface RekatRow {
  prayer: string;
  firstSunnah: number;
  fard: number;
  lastSunnah: number;
  wajib: number;
  total: number;
  note: string;
}

export interface TopicSection {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: { title: string; detail: string }[];
  abdestSteps?: string[];
  farzDis?: { name: string; meaning: string }[];
  farzIc?: { name: string; meaning: string }[];
  rekatTable?: RekatRow[];
  specialPrayers?: { name: string; ruling: string; detail: string }[];
  checkQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    feedback: string;
  };
}

export interface McqQuestion {
  id: string;
  testType: 'pre' | 'post';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTag: string;
}

export interface WrittenQuestion {
  id: string;
  kind: 'tf' | 'fill' | 'classic';
  prompt: string;
  answerKey: string;
  acceptedKeywords?: string[];
  points: number;
  hint?: string;
}

export interface StudentProgress {
  username: string;
  preTestScore?: number;
  preTestTotal?: number;
  postTestScore?: number;
  postTestTotal?: number;
  writtenScore?: number;
  writtenTotal?: number;
  studiedTopicIds: string[];
  gameBestMatchMoves?: number;
  gameBestSortScore?: number;
  gameBestQuizScore?: number;
  lastActiveAt: string;
}

export type StudentTab =
  | 'daily'
  | 'topics'
  | 'pretest'
  | 'written'
  | 'posttest'
  | 'games'
  | 'qr';

export type TeacherTab = 'overview' | 'questions' | 'wisdom' | 'share';
