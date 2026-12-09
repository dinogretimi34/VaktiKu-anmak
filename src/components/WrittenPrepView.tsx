import React, { useState } from 'react';
import { CheckCircle2, Eye, Printer, RotateCcw, XCircle } from 'lucide-react';
import { WrittenQuestion } from '../types';

interface WrittenPrepViewProps {
  questions: WrittenQuestion[];
  previousScore?: number;
  previousTotal?: number;
  onComplete: (score: number, total: number) => void;
}

function normalizeTr(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[.,;:!?()"']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const WrittenPrepView: React.FC<WrittenPrepViewProps> = ({
  questions,
  previousScore,
  previousTotal,
  onComplete,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [graded, setGraded] = useState(false);

  const tfList = questions.filter((q) => q.kind === 'tf');
  const fillList = questions.filter((q) => q.kind === 'fill');
  const classicList = questions.filter((q) => q.kind === 'classic');

  const evaluateQuestion = (q: WrittenQuestion): { earned: number; isOk: boolean } => {
    const raw = answers[q.id] ?? '';
    const norm = normalizeTr(raw);
    if (!norm) return { earned: 0, isOk: false };

    if (q.kind === 'tf') {
      const ok = norm === normalizeTr(q.answerKey);
      return { earned: ok ? q.points : 0, isOk: ok };
    }

    if (q.kind === 'fill') {
      const accepted = q.acceptedKeywords?.length
        ? q.acceptedKeywords
        : [q.answerKey];
      const ok = accepted.some((k) => norm.includes(normalizeTr(k)));
      return { earned: ok ? q.points : 0, isOk: ok };
    }

    // Classic open-ended: keyword coverage estimation
    const keywords = q.acceptedKeywords ?? [];
    if (keywords.length === 0) {
      return { earned: norm.length >= 12 ? q.points : 0, isOk: norm.length >= 12 };
    }
    const matched = keywords.filter((k) => norm.includes(normalizeTr(k))).length;
    const ratio = Math.min(1, matched / Math.min(3, keywords.length));
    const earned = Math.round(q.points * ratio);
    return { earned, isOk: ratio >= 0.5 };
  };

  const totalPossible = questions.reduce((s, q) => s + q.points, 0);
  const totalEarned = questions.reduce(
    (s, q) => s + evaluateQuestion(q).earned,
    0
  );

  const handleGrade = () => {
    setGraded(true);
    onComplete(totalEarned, totalPossible);
  };

  const handleReset = () => {
    setAnswers({});
    setRevealedKeys({});
    setGraded(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Yazılı Öncesi Sınav Provası
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Doğru/Yanlış, boşluk doldurma ve açık uçlu yazılı sorularıyla sınava tam hazırlan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print shrink-0">
          {previousScore !== undefined && previousTotal && (
            <span className="text-xs font-medium text-slate-600 tabular-nums mr-2">
              Kayıtlı Puan:{' '}
              <strong className="text-slate-900">
                {previousScore} / {previousTotal}
              </strong>
            </span>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-300 bg-white text-sm font-medium text-slate-800 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Sınav Kağıdı Yazdır
          </button>
        </div>
      </div>

      {graded && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-teal-800">
              Yazılı Provası Puanın
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
              {totalEarned} / {totalPossible} Puan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Klasik soruların örnek cevap anahtarını aşağıdan inceleyerek eksiklerini tamamlayabilirsin.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-300 bg-white text-sm font-medium text-slate-800 hover:bg-stone-50 transition-colors shrink-0 cursor-pointer no-print"
          >
            <RotateCcw className="w-4 h-4" />
            Sınavı Temizle
          </button>
        </div>
      )}

      {/* Bölüm A: Doğru / Yanlış */}
      <section className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-100 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Bölüm A · Doğru / Yanlış Soruları
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {tfList.reduce((s, q) => s + q.points, 0)} Puan
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {tfList.map((q, idx) => {
            const val = answers[q.id];
            const res = evaluateQuestion(q);
            return (
              <div
                key={q.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">
                    <span className="tabular-nums text-slate-500 mr-1.5">
                      {idx + 1}.
                    </span>
                    {q.prompt}
                  </p>
                  {graded && (
                    <p
                      className={`mt-1 text-xs ${
                        res.isOk ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {res.isOk
                        ? `Doğru (+${q.points} puan)`
                        : `Doğru cevap: ${q.answerKey}${q.hint ? ` — ${q.hint}` : ''}`}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {(['Doğru', 'Yanlış'] as const).map((choice) => {
                    const selected = val === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        disabled={graded}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: choice }))
                        }
                        className={`min-h-[44px] min-w-[76px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                          selected
                            ? 'bg-teal-900 text-white border-teal-900'
                            : 'bg-[#FAF9F6] text-slate-700 border-stone-200 hover:border-stone-400'
                        } ${graded ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bölüm B: Boşluk Doldurma */}
      <section className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-100 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Bölüm B · Boşluk Doldurma Soruları
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {fillList.reduce((s, q) => s + q.points, 0)} Puan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fillList.map((q, idx) => {
            const res = evaluateQuestion(q);
            return (
              <div
                key={q.id}
                className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 space-y-2.5"
              >
                <p className="text-sm font-medium text-slate-900">
                  <span className="tabular-nums text-slate-500 mr-1">
                    {idx + 1}.
                  </span>
                  {q.prompt}
                </p>
                <input
                  type="text"
                  disabled={graded}
                  value={answers[q.id] ?? ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Boşluğa gelecek kelimeyi yaz..."
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                />
                {graded && (
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    {res.isOk ? (
                      <span className="text-emerald-700 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Doğru (+{q.points} puan)
                      </span>
                    ) : (
                      <span className="text-rose-700 inline-flex items-center gap-1">
                        <XCircle className="w-3.5 h-3.5" />
                        Cevap: {q.answerKey}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bölüm C: Klasik Açık Uçlu Sorular */}
      <section className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-baseline justify-between border-b border-stone-100 pb-3">
          <h2 className="text-lg font-semibold text-slate-900">
            Bölüm C · Klasik Yazılı Soruları
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {classicList.reduce((s, q) => s + q.points, 0)} Puan
          </span>
        </div>

        <div className="space-y-4">
          {classicList.map((q, idx) => {
            const res = evaluateQuestion(q);
            const showKey = graded || revealedKeys[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    <span className="tabular-nums text-slate-500 mr-1.5">
                      {idx + 1}.
                    </span>
                    {q.prompt}
                  </p>
                  <span className="text-xs font-medium text-slate-500 shrink-0 tabular-nums">
                    {q.points} puan
                  </span>
                </div>

                <textarea
                  rows={3}
                  disabled={graded}
                  value={answers[q.id] ?? ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }
                  placeholder="Cevabını buraya kendi cümlelerinle yaz..."
                  className="w-full p-3 rounded-xl border border-stone-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedKeys((prev) => ({
                        ...prev,
                        [q.id]: !prev[q.id],
                      }))
                    }
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-medium text-slate-700 hover:bg-stone-50 transition-colors cursor-pointer no-print"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {showKey ? 'Örnek Cevabı Gizle' : 'Örnek Cevabı Gör'}
                  </button>

                  {graded && (
                    <span className="text-xs font-semibold text-teal-900 tabular-nums">
                      Tahmini Puan: {res.earned} / {q.points}
                    </span>
                  )}
                </div>

                {showKey && (
                  <div className="rounded-xl bg-white border border-stone-200 p-3 text-xs sm:text-sm text-slate-700">
                    <strong className="text-slate-900">Örnek Cevap:</strong>{' '}
                    {q.answerKey}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {!graded && (
        <div className="flex justify-end no-print">
          <button
            type="button"
            onClick={handleGrade}
            className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-900 text-white text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
          >
            Yazılı Provasını Bitir ve Puanla
          </button>
        </div>
      )}
    </div>
  );
};
