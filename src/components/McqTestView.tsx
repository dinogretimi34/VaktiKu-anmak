import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { McqQuestion } from '../types';

interface McqTestViewProps {
  testType: 'pre' | 'post';
  questions: McqQuestion[];
  previousScore?: number;
  previousTotal?: number;
  preTestScore?: number;
  preTestTotal?: number;
  onComplete: (score: number, total: number) => void;
  onGoTopics?: () => void;
}

export const McqTestView: React.FC<McqTestViewProps> = ({
  testType,
  questions,
  previousScore,
  previousTotal,
  preTestScore,
  preTestTotal,
  onComplete,
  onGoTopics,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const filtered = questions.filter((q) => q.testType === testType);
  const answeredCount = filtered.filter((q) => answers[q.id] !== undefined).length;

  const score = filtered.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleSubmit = () => {
    setSubmitted(true);
    onComplete(score, filtered.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const title =
    testType === 'pre'
      ? 'Ön Test · Ünite Öncesi Hazırbulunuşluk'
      : 'Son Test · Ünite Sonu Değerlendirme';

  const subtitle =
    testType === 'pre'
      ? 'Konulara başlamadan önce mevcut bilgini ölç. Son testte ne kadar geliştiğini birlikte göreceğiz.'
      : 'Konu tekrarı ve yazılı çalışmasından sonra bilgilerini test et, ön test sonucunla karşılaştır.';

  const prePct =
    preTestScore !== undefined && preTestTotal
      ? Math.round((preTestScore / preTestTotal) * 100)
      : null;
  const currentPct =
    filtered.length > 0 ? Math.round((score / filtered.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="text-sm text-slate-600 tabular-nums shrink-0">
          {previousScore !== undefined && previousTotal ? (
            <span>
              Kayıtlı Sonuç:{' '}
              <strong className="text-slate-900">
                {previousScore} / {previousTotal}
              </strong>
            </span>
          ) : (
            <span>
              Yanıtlanan: {answeredCount} / {filtered.length}
            </span>
          )}
        </div>
      </div>

      {submitted && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-teal-800">
                Değerlendirme Tamamlandı
              </p>
              <h2 className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
                {score} / {filtered.length} Doğru (%{currentPct})
              </h2>
              {testType === 'post' && prePct !== null && (
                <p className="mt-1 text-sm text-slate-600">
                  Ön Test sonucun %{prePct} idi.{' '}
                  <strong className="text-teal-900">
                    {currentPct - prePct >= 0
                      ? `+${currentPct - prePct} puan gelişim sağladın.`
                      : 'Konu tekrarlarıyla puanını daha da yükseltebilirsin.'}
                  </strong>
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-300 bg-white text-sm font-medium text-slate-800 hover:bg-stone-50 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Testi Yeniden Çöz
              </button>
              {testType === 'pre' && onGoTopics && (
                <button
                  type="button"
                  onClick={onGoTopics}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-900 text-white text-sm font-medium hover:bg-teal-800 transition-colors cursor-pointer"
                >
                  Konu Çalışmaya Geç
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          Bu testte henüz soru bulunmuyor. Öğretmen panelinden soru ekleyebilirsiniz.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-500">
                      Soru {idx + 1} · {q.topicTag}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900">
                      {q.question}
                    </h3>
                  </div>
                  {submitted && (
                    <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold">
                      {isCorrect ? (
                        <span className="text-emerald-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          Doğru
                        </span>
                      ) : (
                        <span className="text-rose-700 inline-flex items-center gap-1">
                          <XCircle className="w-4 h-4" />
                          Yanlış
                        </span>
                      )}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;
                    let optClass =
                      'bg-[#FAF9F6] border-stone-200 text-slate-800 hover:border-stone-400';

                    if (!submitted && isPicked) {
                      optClass =
                        'bg-teal-50 border-teal-800 text-teal-950 font-semibold';
                    } else if (submitted) {
                      if (isRightOpt) {
                        optClass =
                          'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                      } else if (isPicked && !isRightOpt) {
                        optClass =
                          'bg-rose-50 border-rose-500 text-rose-950';
                      } else {
                        optClass = 'bg-white border-stone-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={`${q.id}-${optIdx}`}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-colors flex items-center gap-3 ${optClass} ${
                          submitted ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="w-6 h-6 rounded-md border border-current/25 flex items-center justify-center text-xs font-semibold shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <p className="text-xs sm:text-sm text-slate-700 bg-[#FAF9F6] border border-stone-200 rounded-xl p-3">
                    <strong className="text-slate-900">Açıklama:</strong>{' '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-stone-200 rounded-2xl p-5">
              <p className="text-sm text-slate-600 tabular-nums">
                {answeredCount} / {filtered.length} soru işaretlendi.
              </p>
              <button
                type="button"
                onClick={handleSubmit}
                className="min-h-[48px] px-6 py-2.5 rounded-xl bg-teal-900 text-white text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
              >
                Testi Bitir ve Sonucu Gör
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
