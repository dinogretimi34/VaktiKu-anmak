import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  FileText,
  Gamepad2,
  ListChecks,
  LogOut,
  QrCode,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { DailyWisdomView } from './components/DailyWisdomView';
import { GamesView } from './components/GamesView';
import { LoginView } from './components/LoginView';
import { McqTestView } from './components/McqTestView';
import { QrShareCard } from './components/QrShareCard';
import { TeacherPanel } from './components/TeacherPanel';
import { TopicStudyView } from './components/TopicStudyView';
import { WrittenPrepView } from './components/WrittenPrepView';
import {
  DailyWisdom,
  McqQuestion,
  StudentProgress,
  StudentTab,
  TeacherTab,
  UserAccount,
  WrittenQuestion,
} from './types';
import {
  getOrCreateProgress,
  loadAccounts,
  loadAllProgress,
  loadDailyWisdomPool,
  loadMcqs,
  loadSessionUsername,
  loadWrittenQuestions,
  saveAccounts,
  saveAllProgress,
  saveDailyWisdomPool,
  saveMcqs,
  saveSessionUsername,
  saveWrittenQuestions,
} from './utils/storage';

export default function App() {
  const [accounts, setAccounts] = useState<UserAccount[]>(() => loadAccounts());
  const [sessionUsername, setSessionUsername] = useState<string | null>(() =>
    loadSessionUsername()
  );
  const [progressMap, setProgressMap] = useState<Record<string, StudentProgress>>(
    () => loadAllProgress()
  );
  const [mcqs, setMcqs] = useState<McqQuestion[]>(() => loadMcqs());
  const [written, setWritten] = useState<WrittenQuestion[]>(() =>
    loadWrittenQuestions()
  );
  const [wisdomPool, setWisdomPool] = useState<DailyWisdom[]>(() =>
    loadDailyWisdomPool()
  );

  const [studentTab, setStudentTab] = useState<StudentTab>('daily');
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('overview');
  const [showPublicQrModal, setShowPublicQrModal] = useState(false);

  const currentUser = useMemo(
    () =>
      sessionUsername
        ? accounts.find(
            (a) => a.username.toLowerCase() === sessionUsername.toLowerCase()
          ) ?? null
        : null,
    [accounts, sessionUsername]
  );

  const handleLogin = (username: string, password: string): string | null => {
    const found = accounts.find(
      (a) =>
        a.username.toLowerCase() === username.toLowerCase() &&
        a.password === password
    );
    if (!found) {
      return 'Kullanıcı adı veya şifre hatalı. Lütfen kontrol edin.';
    }
    setSessionUsername(found.username);
    saveSessionUsername(found.username);
    if (found.role === 'teacher') {
      setTeacherTab('overview');
    } else {
      setStudentTab('daily');
    }
    return null;
  };

  const handleRegisterStudent = (payload: {
    fullName: string;
    className: string;
    username: string;
    password: string;
  }): string | null => {
    const exists = accounts.some(
      (a) => a.username.toLowerCase() === payload.username.toLowerCase()
    );
    if (exists) {
      return 'Bu kullanıcı adı zaten alınmış. Farklı bir kullanıcı adı deneyin.';
    }
    const newAcc: UserAccount = {
      id: `acc-${Date.now()}`,
      username: payload.username,
      password: payload.password,
      fullName: payload.fullName,
      className: payload.className,
      role: 'student',
      createdAt: new Date().toISOString(),
    };
    const nextAccounts = [...accounts, newAcc];
    setAccounts(nextAccounts);
    saveAccounts(nextAccounts);
    setSessionUsername(newAcc.username);
    saveSessionUsername(newAcc.username);
    setStudentTab('daily');
    return null;
  };

  const handleTeacherAddStudent = (
    student: Omit<UserAccount, 'id' | 'createdAt' | 'role'>
  ): string | null => {
    const exists = accounts.some(
      (a) => a.username.toLowerCase() === student.username.toLowerCase()
    );
    if (exists) {
      return 'Bu kullanıcı adı zaten kayıtlı.';
    }
    const newAcc: UserAccount = {
      ...student,
      id: `acc-${Date.now()}`,
      role: 'student',
      createdAt: new Date().toISOString(),
    };
    const next = [...accounts, newAcc];
    setAccounts(next);
    saveAccounts(next);
    return null;
  };

  const handleDeleteStudent = (id: string) => {
    const next = accounts.filter((a) => a.id !== id);
    setAccounts(next);
    saveAccounts(next);
  };

  const handleLogout = () => {
    setSessionUsername(null);
    saveSessionUsername(null);
  };

  const updateStudentProgress = (
    updater: (prev: StudentProgress) => StudentProgress
  ) => {
    if (!currentUser) return;
    const current = getOrCreateProgress(progressMap, currentUser.username);
    const updated = {
      ...updater(current),
      lastActiveAt: new Date().toISOString(),
    };
    const nextMap = { ...progressMap, [currentUser.username]: updated };
    setProgressMap(nextMap);
    saveAllProgress(nextMap);
  };

  const handleUpdateMcqs = (next: McqQuestion[]) => {
    setMcqs(next);
    saveMcqs(next);
  };

  const handleUpdateWritten = (next: WrittenQuestion[]) => {
    setWritten(next);
    saveWrittenQuestions(next);
  };

  const handleUpdateWisdomPool = (next: DailyWisdom[]) => {
    setWisdomPool(next);
    saveDailyWisdomPool(next);
  };

  if (!currentUser) {
    return (
      <>
        <LoginView
          wisdomPool={wisdomPool}
          onLogin={handleLogin}
          onRegisterStudent={handleRegisterStudent}
          onOpenQuickQr={() => setShowPublicQrModal(true)}
        />

        {showPublicQrModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-[#FAF9F6] border border-stone-200 rounded-2xl max-w-4xl w-full p-5 sm:p-8 relative my-8">
              <button
                type="button"
                onClick={() => setShowPublicQrModal(false)}
                aria-label="Kapat"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white text-slate-700 hover:bg-stone-50 absolute right-4 top-4 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <QrShareCard
                isTeacher={false}
                mcqs={mcqs}
                written={written}
                wisdomPool={wisdomPool}
              />
            </div>
          </div>
        )}
      </>
    );
  }

  const studentNavItems: {
    id: StudentTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'daily',
      label: 'Günlük Ayet & Hadis',
      shortLabel: 'Günlük',
      icon: <Sparkles className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'topics',
      label: 'Konu Çalışma',
      shortLabel: 'Konular',
      icon: <BookOpen className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'pretest',
      label: 'Ön Test',
      shortLabel: 'Ön Test',
      icon: <ClipboardCheck className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'written',
      label: 'Yazılı Hazırlık',
      shortLabel: 'Yazılı',
      icon: <FileText className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'posttest',
      label: 'Son Test',
      shortLabel: 'Son Test',
      icon: <Award className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'games',
      label: 'Oyunlar',
      shortLabel: 'Oyunlar',
      icon: <Gamepad2 className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'qr',
      label: 'QR Kod & Tek Dosya',
      shortLabel: 'QR Kod',
      icon: <QrCode className="w-4 h-4 shrink-0" />,
    },
  ];

  const teacherNavItems: {
    id: TeacherTab;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'overview',
      label: 'Sınıf Özeti & Öğrenciler',
      shortLabel: 'Öğrenciler',
      icon: <Users className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'questions',
      label: 'Soru & Sınav Yönetimi',
      shortLabel: 'Sorular',
      icon: <ListChecks className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'wisdom',
      label: 'Günlük Ayet & Hadis',
      shortLabel: 'Ayet/Hadis',
      icon: <Sparkles className="w-4 h-4 shrink-0" />,
    },
    {
      id: 'share',
      label: 'QR Kod & Tek Dosya',
      shortLabel: 'QR & İndir',
      icon: <QrCode className="w-4 h-4 shrink-0" />,
    },
  ];

  const currentProgress = getOrCreateProgress(progressMap, currentUser.username);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      {/* Compact Sticky Top Bar (<= 56px height) */}
      <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-stone-200 no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-teal-900 whitespace-nowrap shrink-0">
            5. Sınıf Namaz Atölyesi
          </span>

          <div className="flex items-center gap-3 min-w-0">
            <span className="hidden sm:inline text-xs text-slate-600 truncate max-w-[240px]">
              {currentUser.fullName} ·{' '}
              {currentUser.role === 'teacher' ? 'Öğretmen Paneli' : currentUser.className}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Çıkış Yap
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout: Left Sidebar (Desktop) + Content Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8 pb-24 lg:pb-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 sticky top-20 bg-white border border-stone-200 rounded-2xl p-3 no-print">
            <div className="px-3 py-2.5 border-b border-stone-100 mb-2">
              <p className="text-xs font-medium text-slate-500">
                {currentUser.role === 'teacher' ? 'Öğretmen Menüsü' : 'Öğrenci Menüsü'}
              </p>
              <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                {currentUser.fullName}
              </p>
            </div>

            <nav className="space-y-1" aria-label="Ana menü">
              {currentUser.role === 'student'
                ? studentNavItems.map((item) => {
                    const active = studentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setStudentTab(item.id)}
                        className={`w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-teal-900 text-white'
                            : 'text-slate-700 hover:bg-stone-100 hover:text-slate-900'
                        }`}
                      >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })
                : teacherNavItems.map((item) => {
                    const active = teacherTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTeacherTab(item.id)}
                        className={`w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-teal-900 text-white'
                            : 'text-slate-700 hover:bg-stone-100 hover:text-slate-900'
                        }`}
                      >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
            </nav>
          </aside>

          {/* Main Workspace Area */}
          <main className="flex-1 min-w-0 w-full">
            {currentUser.role === 'teacher' ? (
              <TeacherPanel
                activeTab={teacherTab}
                accounts={accounts}
                progressMap={progressMap}
                mcqs={mcqs}
                written={written}
                wisdomPool={wisdomPool}
                onAddStudent={handleTeacherAddStudent}
                onDeleteStudent={handleDeleteStudent}
                onUpdateMcqs={handleUpdateMcqs}
                onUpdateWritten={handleUpdateWritten}
                onUpdateWisdomPool={handleUpdateWisdomPool}
              />
            ) : (
              <>
                {studentTab === 'daily' && (
                  <DailyWisdomView
                    studentName={currentUser.fullName}
                    wisdomPool={wisdomPool}
                    progress={currentProgress}
                    onNavigate={setStudentTab}
                  />
                )}

                {studentTab === 'topics' && (
                  <TopicStudyView
                    studiedTopicIds={currentProgress.studiedTopicIds}
                    onToggleStudied={(topicId) =>
                      updateStudentProgress((prev) => {
                        const exists = prev.studiedTopicIds.includes(topicId);
                        return {
                          ...prev,
                          studiedTopicIds: exists
                            ? prev.studiedTopicIds.filter((id) => id !== topicId)
                            : [...prev.studiedTopicIds, topicId],
                        };
                      })
                    }
                  />
                )}

                {studentTab === 'pretest' && (
                  <McqTestView
                    testType="pre"
                    questions={mcqs}
                    previousScore={currentProgress.preTestScore}
                    previousTotal={currentProgress.preTestTotal}
                    onComplete={(score, total) =>
                      updateStudentProgress((prev) => ({
                        ...prev,
                        preTestScore: score,
                        preTestTotal: total,
                      }))
                    }
                    onGoTopics={() => setStudentTab('topics')}
                  />
                )}

                {studentTab === 'written' && (
                  <WrittenPrepView
                    questions={written}
                    previousScore={currentProgress.writtenScore}
                    previousTotal={currentProgress.writtenTotal}
                    onComplete={(score, total) =>
                      updateStudentProgress((prev) => ({
                        ...prev,
                        writtenScore: score,
                        writtenTotal: total,
                      }))
                    }
                  />
                )}

                {studentTab === 'posttest' && (
                  <McqTestView
                    testType="post"
                    questions={mcqs}
                    previousScore={currentProgress.postTestScore}
                    previousTotal={currentProgress.postTestTotal}
                    preTestScore={currentProgress.preTestScore}
                    preTestTotal={currentProgress.preTestTotal}
                    onComplete={(score, total) =>
                      updateStudentProgress((prev) => ({
                        ...prev,
                        postTestScore: score,
                        postTestTotal: total,
                      }))
                    }
                  />
                )}

                {studentTab === 'games' && (
                  <GamesView
                    progress={currentProgress}
                    onUpdateGameRecord={(update) =>
                      updateStudentProgress((prev) => ({
                        ...prev,
                        ...update,
                      }))
                    }
                  />
                )}

                {studentTab === 'qr' && (
                  <QrShareCard
                    isTeacher={false}
                    mcqs={mcqs}
                    written={written}
                    wisdomPool={wisdomPool}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Compact thumb zone <= 58px height) */}
      <nav
        aria-label="Mobil alt menü"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-1.5 no-print"
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          {currentUser.role === 'student'
            ? studentNavItems.map((item) => {
                const active = studentTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStudentTab(item.id)}
                    className={`min-h-[46px] min-w-[72px] flex-1 flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-teal-900 text-white'
                        : 'text-slate-600 hover:bg-stone-100'
                    }`}
                  >
                    {item.icon}
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })
            : teacherNavItems.map((item) => {
                const active = teacherTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTeacherTab(item.id)}
                    className={`min-h-[46px] min-w-[80px] flex-1 flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-teal-900 text-white'
                        : 'text-slate-600 hover:bg-stone-100'
                    }`}
                  >
                    {item.icon}
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
        </div>
      </nav>
    </div>
  );
}
