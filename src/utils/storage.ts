import {
  DEFAULT_DAILY_WISDOM,
  DEFAULT_MCQ_QUESTIONS,
  DEFAULT_WRITTEN_QUESTIONS,
} from '../data/namazCurriculum';
import {
  DailyWisdom,
  McqQuestion,
  StudentProgress,
  UserAccount,
  WrittenQuestion,
} from '../types';

const KEYS = {
  accounts: 'namaz5_accounts_v1',
  session: 'namaz5_session_v1',
  progress: 'namaz5_progress_v1',
  mcqs: 'namaz5_mcqs_v1',
  written: 'namaz5_written_v1',
  wisdom: 'namaz5_wisdom_v1',
};

const DEFAULT_ACCOUNTS: UserAccount[] = [
  {
    id: 'acc-teacher-1',
    username: 'ogretmen',
    password: '1234',
    fullName: 'Din Kültürü Öğretmeni',
    role: 'teacher',
    className: '5. Sınıflar',
    createdAt: '2026-09-15T08:00:00Z',
  },
  {
    id: 'acc-student-1',
    username: 'ogrenci',
    password: '1234',
    fullName: 'Ahmet Yılmaz',
    role: 'student',
    className: '5-A',
    createdAt: '2026-09-15T08:10:00Z',
  },
  {
    id: 'acc-student-2',
    username: 'zeynep',
    password: '1234',
    fullName: 'Zeynep Kaya',
    role: 'student',
    className: '5-A',
    createdAt: '2026-09-16T09:00:00Z',
  },
  {
    id: 'acc-student-3',
    username: 'kerem',
    password: '1234',
    fullName: 'Kerem Demir',
    role: 'student',
    className: '5-B',
    createdAt: '2026-09-16T09:05:00Z',
  },
];

const DEFAULT_PROGRESS: Record<string, StudentProgress> = {
  ogrenci: {
    username: 'ogrenci',
    preTestScore: 6,
    preTestTotal: 10,
    studiedTopicIds: ['t1', 't2'],
    lastActiveAt: '2026-12-08T14:20:00Z',
  },
  zeynep: {
    username: 'zeynep',
    preTestScore: 5,
    preTestTotal: 10,
    postTestScore: 9,
    postTestTotal: 10,
    writtenScore: 90,
    writtenTotal: 100,
    studiedTopicIds: ['t1', 't2', 't3', 't4', 't5'],
    gameBestMatchMoves: 7,
    gameBestSortScore: 12,
    gameBestQuizScore: 90,
    lastActiveAt: '2026-12-09T09:15:00Z',
  },
  kerem: {
    username: 'kerem',
    preTestScore: 4,
    preTestTotal: 10,
    postTestScore: 8,
    postTestTotal: 10,
    writtenScore: 80,
    writtenTotal: 100,
    studiedTopicIds: ['t1', 't2', 't3'],
    gameBestSortScore: 10,
    lastActiveAt: '2026-12-08T18:45:00Z',
  },
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues safely
  }
}

export function loadAccounts(): UserAccount[] {
  const list = readJson<UserAccount[]>(KEYS.accounts, DEFAULT_ACCOUNTS);
  if (list.length === 0) {
    writeJson(KEYS.accounts, DEFAULT_ACCOUNTS);
    return DEFAULT_ACCOUNTS;
  }
  return list;
}

export function saveAccounts(accounts: UserAccount[]): void {
  writeJson(KEYS.accounts, accounts);
}

export function loadSessionUsername(): string | null {
  try {
    return localStorage.getItem(KEYS.session);
  } catch {
    return null;
  }
}

export function saveSessionUsername(username: string | null): void {
  try {
    if (username) {
      localStorage.setItem(KEYS.session, username);
    } else {
      localStorage.removeItem(KEYS.session);
    }
  } catch {
    // Ignore
  }
}

export function loadAllProgress(): Record<string, StudentProgress> {
  return readJson<Record<string, StudentProgress>>(KEYS.progress, DEFAULT_PROGRESS);
}

export function saveAllProgress(map: Record<string, StudentProgress>): void {
  writeJson(KEYS.progress, map);
}

export function getOrCreateProgress(
  map: Record<string, StudentProgress>,
  username: string
): StudentProgress {
  return (
    map[username] ?? {
      username,
      studiedTopicIds: [],
      lastActiveAt: new Date().toISOString(),
    }
  );
}

export function loadMcqs(): McqQuestion[] {
  return readJson<McqQuestion[]>(KEYS.mcqs, DEFAULT_MCQ_QUESTIONS);
}

export function saveMcqs(list: McqQuestion[]): void {
  writeJson(KEYS.mcqs, list);
}

export function loadWrittenQuestions(): WrittenQuestion[] {
  return readJson<WrittenQuestion[]>(KEYS.written, DEFAULT_WRITTEN_QUESTIONS);
}

export function saveWrittenQuestions(list: WrittenQuestion[]): void {
  writeJson(KEYS.written, list);
}

export function loadDailyWisdomPool(): DailyWisdom[] {
  return readJson<DailyWisdom[]>(KEYS.wisdom, DEFAULT_DAILY_WISDOM);
}

export function saveDailyWisdomPool(list: DailyWisdom[]): void {
  writeJson(KEYS.wisdom, list);
}
