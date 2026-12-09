import React, { useState } from 'react';
import { Plus, RotateCcw, Trash2, UserPlus } from 'lucide-react';
import {
  DEFAULT_DAILY_WISDOM,
  DEFAULT_MCQ_QUESTIONS,
  DEFAULT_WRITTEN_QUESTIONS,
  TOPIC_SECTIONS,
} from '../data/namazCurriculum';
import {
  DailyWisdom,
  McqQuestion,
  StudentProgress,
  TeacherTab,
  UserAccount,
  WrittenQuestion,
} from '../types';
import { QrShareCard } from './QrShareCard';

interface TeacherPanelProps {
  activeTab: TeacherTab;
  accounts: UserAccount[];
  progressMap: Record<string, StudentProgress>;
  mcqs: McqQuestion[];
  written: WrittenQuestion[];
  wisdomPool: DailyWisdom[];
  onAddStudent: (student: Omit<UserAccount, 'id' | 'createdAt' | 'role'>) => string | null;
  onDeleteStudent: (id: string) => void;
  onUpdateMcqs: (next: McqQuestion[]) => void;
  onUpdateWritten: (next: WrittenQuestion[]) => void;
  onUpdateWisdomPool: (next: DailyWisdom[]) => void;
}

export const TeacherPanel: React.FC<TeacherPanelProps> = ({
  activeTab,
  accounts,
  progressMap,
  mcqs,
  written,
  wisdomPool,
  onAddStudent,
  onDeleteStudent,
  onUpdateMcqs,
  onUpdateWritten,
  onUpdateWisdomPool,
}) => {
  // Student add form
  const [newFullName, setNewFullName] = useState('');
  const [newClass, setNewClass] = useState('5-A');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('1234');
  const [studentErr, setStudentErr] = useState<string | null>(null);

  // Question manager state
  const [qCategory, setQCategory] = useState<'pre' | 'post' | 'written'>('pre');
  const [qPrompt, setQPrompt] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrectIdx, setQCorrectIdx] = useState(0);
  const [qExplanation, setQExplanation] = useState('');
  const [wKind, setWKind] = useState<'tf' | 'fill' | 'classic'>('classic');
  const [wAnswerKey, setWAnswerKey] = useState('');
  const [wPoints, setWPoints] = useState(10);

  // Wisdom add state
  const [wTheme, setWTheme] = useState('');
  const [wAyah, setWAyah] = useState('');
  const [wAyahSource, setWAyahSource] = useState('');
  const [wHadith, setWHadith] = useState('');
  const [wHadithSource, setWHadithSource] = useState('');
  const [wLesson, setWLesson] = useState('');

  const students = accounts.filter((a) => a.role === 'student');

  const preList = students
    .map((s) => progressMap[s.username])
    .filter((p) => p?.preTestScore !== undefined && p.preTestTotal);
  const postList = students
    .map((s) => progressMap[s.username])
    .filter((p) => p?.postTestScore !== undefined && p.postTestTotal);
  const writtenList = students
    .map((s) => progressMap[s.username])
    .filter((p) => p?.writtenScore !== undefined && p.writtenTotal);

  const avgPre = preList.length
    ? Math.round(
        preList.reduce(
          (acc, p) => acc + ((p.preTestScore ?? 0) / (p.preTestTotal ?? 10)) * 100,
          0
        ) / preList.length
      )
    : null;
  const avgPost = postList.length
    ? Math.round(
        postList.reduce(
          (acc, p) => acc + ((p.postTestScore ?? 0) / (p.postTestTotal ?? 10)) * 100,
          0
        ) / postList.length
      )
    : null;
  const avgWritten = writtenList.length
    ? Math.round(
        writtenList.reduce((acc, p) => acc + (p.writtenScore ?? 0), 0) /
          writtenList.length
      )
    : null;

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName.trim() || !newUsername.trim() || !newPassword.trim()) {
      setStudentErr('Lütfen ad soyad, kullanıcı adı ve şifre alanlarını doldurun.');
      return;
    }
    const err = onAddStudent({
      fullName: newFullName.trim(),
      className: newClass.trim() || '5-A',
      username: newUsername.trim().toLowerCase(),
      password: newPassword.trim(),
    });
    if (err) {
      setStudentErr(err);
      return;
    }
    setStudentErr(null);
    setNewFullName('');
    setNewUsername('');
    setNewPassword('1234');
  };

  const handleAddMcq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !qOptA.trim() || !qOptB.trim() || !qOptC.trim() || !qOptD.trim()) {
      return;
    }
    const newItem: McqQuestion = {
      id: `${qCategory}-${Date.now()}`,
      testType: qCategory === 'post' ? 'post' : 'pre',
      topicTag: 'Öğretmen Sorusu',
      question: qPrompt.trim(),
      options: [qOptA.trim(), qOptB.trim(), qOptC.trim(), qOptD.trim()],
      correctIndex: qCorrectIdx,
      explanation: qExplanation.trim() || 'Öğretmen tarafından eklendi.',
    };
    onUpdateMcqs([...mcqs, newItem]);
    setQPrompt('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQExplanation('');
  };

  const handleAddWritten = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim() || !wAnswerKey.trim()) return;
    const newItem: WrittenQuestion = {
      id: `w-custom-${Date.now()}`,
      kind: wKind,
      prompt: qPrompt.trim(),
      answerKey: wAnswerKey.trim(),
      points: Number(wPoints) || 10,
    };
    onUpdateWritten([...written, newItem]);
    setQPrompt('');
    setWAnswerKey('');
  };

  const handleAddWisdom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wAyah.trim() || !wHadith.trim() || !wLesson.trim()) return;
    const next: DailyWisdom = {
      id: `w-custom-${Date.now()}`,
      theme: wTheme.trim() || 'Günlük Değer',
      ayahText: wAyah.trim(),
      ayahSource: wAyahSource.trim() || 'Kur’an-ı Kerim',
      hadithText: wHadith.trim(),
      hadithSource: wHadithSource.trim() || 'Hadis-i Şerif',
      childLesson: wLesson.trim(),
    };
    onUpdateWisdomPool([...wisdomPool, next]);
    setWTheme('');
    setWAyah('');
    setWAyahSource('');
    setWHadith('');
    setWHadithSource('');
    setWLesson('');
  };

  if (activeTab === 'share') {
    return (
      <QrShareCard
        isTeacher={true}
        mcqs={mcqs}
        written={written}
        wisdomPool={wisdomPool}
      />
    );
  }

  if (activeTab === 'overview') {
    return (
      <div className="space-y-6">
        <div className="border-b border-stone-200 pb-4">
          <h1 className="text-2xl font-semibold text-slate-900">
            Öğretmen Kontrol Paneli · Sınıf Özeti
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Öğrencilerin ön test, son test, yazılı hazırlık ve konu tamamlama durumlarını takip edin.
          </p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Kayıtlı Öğrenci</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {students.length}
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Ön Test Ortalaması</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {avgPre !== null ? `%${avgPre}` : '-'}
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Son Test Ortalaması</p>
            <p className="mt-1 text-2xl font-semibold text-teal-900 tabular-nums">
              {avgPost !== null ? `%${avgPost}` : '-'}
            </p>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Yazılı Provası Ort.</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {avgWritten !== null ? `${avgWritten} Puan` : '-'}
            </p>
          </div>
        </div>

        {/* Student Progress Table */}
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-stone-100">
            <h2 className="text-lg font-semibold text-slate-900">
              Öğrenci Başarı Listesi
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#FAF9F6] border-b border-stone-200 text-xs text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">Öğrenci</th>
                  <th className="py-3 px-3 font-semibold">Kullanıcı Adı</th>
                  <th className="py-3 px-3 font-semibold">Şifre</th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">
                    Konular
                  </th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">
                    Ön Test
                  </th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">
                    Son Test
                  </th>
                  <th className="py-3 px-3 font-semibold text-right tabular-nums">
                    Yazılı
                  </th>
                  <th className="py-3 px-4 font-semibold text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {students.map((s) => {
                  const p = progressMap[s.username];
                  return (
                    <tr key={s.id} className="hover:bg-stone-50/60">
                      <td className="py-3 px-4">
                        <span className="font-semibold text-slate-900 block">
                          {s.fullName}
                        </span>
                        <span className="text-xs text-slate-500">
                          {s.className}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-700">
                        {s.username}
                      </td>
                      <td className="py-3 px-3 font-mono text-xs text-slate-500">
                        {s.password}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-700">
                        {p?.studiedTopicIds.length ?? 0} / {TOPIC_SECTIONS.length}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-700">
                        {p?.preTestScore !== undefined
                          ? `${p.preTestScore}/${p.preTestTotal}`
                          : '-'}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums font-semibold text-teal-900">
                        {p?.postTestScore !== undefined
                          ? `${p.postTestScore}/${p.postTestTotal}`
                          : '-'}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums text-slate-800">
                        {p?.writtenScore !== undefined
                          ? `${p.writtenScore}/${p.writtenTotal}`
                          : '-'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteStudent(s.id)}
                          aria-label={`${s.fullName} sil`}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Student Form */}
        <form
          onSubmit={handleCreateStudent}
          className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-teal-800" />
            <h2 className="text-lg font-semibold text-slate-900">
              Yeni Öğrenci Hesabı Oluştur
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              value={newFullName}
              onChange={(e) => setNewFullName(e.target.value)}
              placeholder="Ad Soyad (ör. Elif Şahin)"
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
            <input
              type="text"
              value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
              placeholder="Sınıf (ör. 5-A)"
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
            <input
              type="text"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              placeholder="Kullanıcı Adı (ör. elif5a)"
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
            <input
              type="text"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Şifre (ör. 1234)"
              className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>

          {studentErr && <p className="text-xs text-rose-700">{studentErr}</p>}

          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Öğrenciyi Ekle
          </button>
        </form>
      </div>
    );
  }

  if (activeTab === 'questions') {
    const activeMcqs = mcqs.filter((q) => q.testType === qCategory);
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              Soru ve Sınav Havuzu Yönetimi
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Ön test, son test veya yazılı sınav provasına yeni sorular ekleyin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onUpdateMcqs(DEFAULT_MCQ_QUESTIONS);
              onUpdateWritten(DEFAULT_WRITTEN_QUESTIONS);
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-700 hover:bg-stone-50 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Varsayılan Sorulara Dön
          </button>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 gap-1">
          {(
            [
              { id: 'pre', label: 'Ön Test Soruları' },
              { id: 'post', label: 'Son Test Soruları' },
              { id: 'written', label: 'Yazılı Soruları' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setQCategory(tab.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                qCategory === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Add Question Form */}
        {qCategory !== 'written' ? (
          <form
            onSubmit={handleAddMcq}
            className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-slate-900">
              {qCategory === 'pre' ? 'Ön Teste' : 'Son Teste'} Çoktan Seçmeli Soru Ekle
            </h2>
            <input
              type="text"
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="Soru metnini yazın..."
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={qOptA}
                onChange={(e) => setQOptA(e.target.value)}
                placeholder="A Seçeneği"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
              <input
                type="text"
                value={qOptB}
                onChange={(e) => setQOptB(e.target.value)}
                placeholder="B Seçeneği"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
              <input
                type="text"
                value={qOptC}
                onChange={(e) => setQOptC(e.target.value)}
                placeholder="C Seçeneği"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
              <input
                type="text"
                value={qOptD}
                onChange={(e) => setQOptD(e.target.value)}
                placeholder="D Seçeneği"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={qCorrectIdx}
                onChange={(e) => setQCorrectIdx(Number(e.target.value))}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
              >
                <option value={0}>Doğru Cevap: A</option>
                <option value={1}>Doğru Cevap: B</option>
                <option value={2}>Doğru Cevap: C</option>
                <option value={3}>Doğru Cevap: D</option>
              </select>
              <input
                type="text"
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                placeholder="Kısa çözüm açıklaması (isteğe bağlı)"
                className="sm:col-span-2 min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <button
              type="submit"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Soruyu Ekle
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleAddWritten}
            className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4"
          >
            <h2 className="text-base font-semibold text-slate-900">
              Yazılı Hazırlık Provasına Soru Ekle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={wKind}
                onChange={(e) =>
                  setWKind(e.target.value as 'tf' | 'fill' | 'classic')
                }
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm bg-white"
              >
                <option value="classic">Klasik Açık Uçlu</option>
                <option value="fill">Boşluk Doldurma</option>
                <option value="tf">Doğru / Yanlış</option>
              </select>
              <input
                type="number"
                min={1}
                max={50}
                value={wPoints}
                onChange={(e) => setWPoints(Number(e.target.value))}
                placeholder="Puan"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
              <input
                type="text"
                value={wAnswerKey}
                onChange={(e) => setWAnswerKey(e.target.value)}
                placeholder="Cevap Anahtarı (D/Y için: Doğru veya Yanlış)"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <input
              type="text"
              value={qPrompt}
              onChange={(e) => setQPrompt(e.target.value)}
              placeholder="Yazılı sorusunu yazın..."
              className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
            />
            <button
              type="submit"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Yazılı Sorusu Ekle
            </button>
          </form>
        )}

        {/* Current Question List */}
        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
          {qCategory !== 'written'
            ? activeMcqs.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="tabular-nums text-slate-500 mr-1.5">
                        {idx + 1}.
                      </span>
                      {q.question}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Doğru Cevap:{' '}
                      <strong>
                        {String.fromCharCode(65 + q.correctIndex)}){' '}
                        {q.options[q.correctIndex]}
                      </strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateMcqs(mcqs.filter((item) => item.id !== q.id))
                    }
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                    aria-label="Soruyu sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            : written.map((w, idx) => (
                <div
                  key={w.id}
                  className="p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {w.kind === 'tf'
                        ? 'Doğru / Yanlış'
                        : w.kind === 'fill'
                        ? 'Boşluk Doldurma'
                        : 'Klasik'}{' '}
                      · {w.points} puan
                    </p>
                    <p className="text-sm font-semibold text-slate-900 mt-0.5">
                      <span className="tabular-nums text-slate-500 mr-1.5">
                        {idx + 1}.
                      </span>
                      {w.prompt}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Cevap: {w.answerKey}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateWritten(written.filter((item) => item.id !== w.id))
                    }
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                    aria-label="Soruyu sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
        </div>
      </div>
    );
  }

  // Wisdom Pool Tab
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Günlük Ayet ve Hadis Havuzu
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Öğrenci ekranında her gün takvime göre otomatik olarak sıradaki ayet ve hadis gösterilir.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onUpdateWisdomPool(DEFAULT_DAILY_WISDOM)}
          className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-700 hover:bg-stone-50 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Varsayılana Sıfırla
        </button>
      </div>

      <form
        onSubmit={handleAddWisdom}
        className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-3"
      >
        <h2 className="text-base font-semibold text-slate-900">
          Havuza Yeni Günlük Ayet ve Hadis Ekle
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={wTheme}
            onChange={(e) => setWTheme(e.target.value)}
            placeholder="Tema (ör. Yardımlaşma)"
            className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
          />
          <input
            type="text"
            value={wAyahSource}
            onChange={(e) => setWAyahSource(e.target.value)}
            placeholder="Ayet Kaynağı (ör. Bakara, 43)"
            className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
          />
          <input
            type="text"
            value={wHadithSource}
            onChange={(e) => setWHadithSource(e.target.value)}
            placeholder="Hadis Kaynağı (ör. Müslim)"
            className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={wAyah}
            onChange={(e) => setWAyah(e.target.value)}
            placeholder="Ayet Meali..."
            className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
          />
          <input
            type="text"
            value={wHadith}
            onChange={(e) => setWHadith(e.target.value)}
            placeholder="Hadis-i Şerif..."
            className="min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
          />
        </div>
        <input
          type="text"
          value={wLesson}
          onChange={(e) => setWLesson(e.target.value)}
          placeholder="Çocuklar için kısa açıklama..."
          className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 text-sm"
        />
        <button
          type="submit"
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Havuza Ekle
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {wisdomPool.map((w, idx) => (
          <div
            key={w.id}
            className="bg-white border border-stone-200 rounded-2xl p-4 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-teal-800 tabular-nums">
                Gün {idx + 1} · {w.theme}
              </span>
              {wisdomPool.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateWisdomPool(
                      wisdomPool.filter((item) => item.id !== w.id)
                    )
                  }
                  className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-700 cursor-pointer"
                  aria-label="Kaydı sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-slate-900 font-medium">
              Ayet: “{w.ayahText}” ({w.ayahSource})
            </p>
            <p className="text-sm text-slate-700">
              Hadis: “{w.hadithText}” ({w.hadithSource})
            </p>
            <p className="text-xs text-slate-500">{w.childLesson}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
