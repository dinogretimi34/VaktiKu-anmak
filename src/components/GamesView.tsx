import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, RefreshCw, Trophy, XCircle } from 'lucide-react';
import { FARZ_SORT_ITEMS, REKAT_MATCH_PAIRS } from '../data/namazCurriculum';
import { StudentProgress } from '../types';

interface GamesViewProps {
  progress: StudentProgress;
  onUpdateGameRecord: (update: {
    gameBestMatchMoves?: number;
    gameBestSortScore?: number;
    gameBestQuizScore?: number;
  }) => void;
}

interface MatchCard {
  uid: string;
  pairId: string;
  text: string;
  kind: 'prayer' | 'answer';
}

function buildDeck(): MatchCard[] {
  const raw: MatchCard[] = [];
  REKAT_MATCH_PAIRS.forEach((p) => {
    raw.push({
      uid: `${p.id}-p`,
      pairId: p.id,
      text: p.prayer,
      kind: 'prayer',
    });
    raw.push({
      uid: `${p.id}-a`,
      pairId: p.id,
      text: p.answer,
      kind: 'answer',
    });
  });
  for (let i = raw.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [raw[i], raw[j]] = [raw[j], raw[i]];
  }
  return raw;
}

const SPEED_QUESTIONS: {
  q: string;
  options: string[];
  correct: number;
}[] = [
  {
    q: 'Sabah namazı toplam kaç rekâttır?',
    options: ['2 rekât', '4 rekât', '5 rekât', '8 rekât'],
    correct: 1,
  },
  {
    q: 'Hangisi namazın dışındaki farzlardan biridir?',
    options: ['Kıyam', 'Rükû', 'İstikbal-i Kıble', 'Secde'],
    correct: 2,
  },
  {
    q: 'Akşam namazının farzı kaç rekâttır?',
    options: ['2', '3', '4', '5'],
    correct: 1,
  },
  {
    q: 'Namazda ayakta durmaya ne ad verilir?',
    options: ['Kıyam', 'Kıraat', 'Rükû', 'Niyet'],
    correct: 0,
  },
  {
    q: 'Vitir namazının hükmü nedir?',
    options: ['Farz', 'Vacip', 'Sünnet', 'Nafile'],
    correct: 1,
  },
  {
    q: 'Abdestin kaç farzı vardır?',
    options: ['3', '4', '6', '12'],
    correct: 1,
  },
  {
    q: 'Rükû ve secdesi olmayan namaz hangisidir?',
    options: ['Bayram', 'Teravih', 'Cenaze', 'Cuma'],
    correct: 2,
  },
  {
    q: 'Bir günde Vitir dahil toplam kaç rekât namaz kılınır?',
    options: ['30', '35', '40', '45'],
    correct: 2,
  },
  {
    q: 'Namaza başlarken "Allahu Ekber" demeye ne denir?',
    options: ['İftitah Tekbiri', 'Selam', 'Kâde-i Ahîre', 'Taharet'],
    correct: 0,
  },
  {
    q: 'Su yoksa temiz toprakla yapılan temizlik hangisidir?',
    options: ['Gusül', 'Teyemmüm', 'Mesh', 'Kıraat'],
    correct: 1,
  },
];

export const GamesView: React.FC<GamesViewProps> = ({
  progress,
  onUpdateGameRecord,
}) => {
  const [activeGame, setActiveGame] = useState<'match' | 'sort' | 'quiz'>('match');

  // Game 1: Rekat Match
  const [deck, setDeck] = useState<MatchCard[]>(() => buildDeck());
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [lockBoard, setLockBoard] = useState(false);

  const resetMatch = () => {
    setDeck(buildDeck());
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLockBoard(false);
  };

  const handleFlip = (card: MatchCard) => {
    if (lockBoard) return;
    if (flippedUids.includes(card.uid)) return;
    if (matchedPairIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = deck.find((c) => c.uid === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedUids([]);
        if (nextMatched.length === REKAT_MATCH_PAIRS.length) {
          if (
            progress.gameBestMatchMoves === undefined ||
            nextMoves < progress.gameBestMatchMoves
          ) {
            onUpdateGameRecord({ gameBestMatchMoves: nextMoves });
          }
        }
      } else {
        setLockBoard(true);
        setTimeout(() => {
          setFlippedUids([]);
          setLockBoard(false);
        }, 700);
      }
    }
  };

  // Game 2: 12 Farz Sorter
  const [sortPicks, setSortPicks] = useState<Record<string, 'dis' | 'ic'>>({});

  const sortCorrectCount = FARZ_SORT_ITEMS.filter(
    (item) => sortPicks[item.id] === item.category
  ).length;
  const sortAnsweredCount = Object.keys(sortPicks).length;

  const handlePickSort = (id: string, cat: 'dis' | 'ic') => {
    const next = { ...sortPicks, [id]: cat };
    setSortPicks(next);
    const nextScore = FARZ_SORT_ITEMS.filter(
      (item) => next[item.id] === item.category
    ).length;
    if (
      progress.gameBestSortScore === undefined ||
      nextScore > progress.gameBestSortScore
    ) {
      onUpdateGameRecord({ gameBestSortScore: nextScore });
    }
  };

  // Game 3: Speed Quiz (45 seconds)
  const [quizRunning, setQuizRunning] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(45);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (!quizRunning) return;
    if (timeLeft <= 0) {
      setQuizRunning(false);
      setQuizFinished(true);
      if (
        progress.gameBestQuizScore === undefined ||
        quizScore > progress.gameBestQuizScore
      ) {
        onUpdateGameRecord({ gameBestQuizScore: quizScore });
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [quizRunning, timeLeft, quizScore, progress.gameBestQuizScore, onUpdateGameRecord]);

  const startQuiz = () => {
    setTimeLeft(45);
    setQuizIdx(0);
    setQuizScore(0);
    setStreak(0);
    setQuizFinished(false);
    setQuizRunning(true);
  };

  const answerSpeedQuiz = (optIdx: number) => {
    const q = SPEED_QUESTIONS[quizIdx % SPEED_QUESTIONS.length];
    let updatedScore = quizScore;
    if (optIdx === q.correct) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      updatedScore = quizScore + 10 + (nextStreak >= 3 ? 5 : 0);
      setQuizScore(updatedScore);
    } else {
      setStreak(0);
    }

    if (quizIdx + 1 >= SPEED_QUESTIONS.length) {
      setQuizRunning(false);
      setQuizFinished(true);
      if (
        progress.gameBestQuizScore === undefined ||
        updatedScore > progress.gameBestQuizScore
      ) {
        onUpdateGameRecord({ gameBestQuizScore: updatedScore });
      }
    } else {
      setQuizIdx((i) => i + 1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Eğitici Namaz Oyunları
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Öğrendiklerini oyunlarla pekiştir, rekorlarını geliştir.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 tabular-nums">
          <span>
            Eşleştirme Rekoru:{' '}
            <strong className="text-slate-900">
              {progress.gameBestMatchMoves
                ? `${progress.gameBestMatchMoves} hamle`
                : '-'}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Farz Ayırma:{' '}
            <strong className="text-slate-900">
              {progress.gameBestSortScore ?? 0}/12
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Hızlı Bilgi:{' '}
            <strong className="text-slate-900">
              {progress.gameBestQuizScore ?? 0} puan
            </strong>
          </span>
        </div>
      </div>

      {/* Game Switcher */}
      <div className="inline-flex flex-wrap p-1 rounded-xl bg-stone-100 border border-stone-200 gap-1">
        <button
          type="button"
          onClick={() => setActiveGame('match')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'match'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          1. Rekât Eşleştirme
        </button>
        <button
          type="button"
          onClick={() => setActiveGame('sort')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'sort'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          2. 12 Farz Ayırma
        </button>
        <button
          type="button"
          onClick={() => setActiveGame('quiz')}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeGame === 'quiz'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          3. Hızlı Bilgi Yarışması
        </button>
      </div>

      {/* Game 1: Rekat Match */}
      {activeGame === 'match' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Rekât Eşleştirme Kartları
              </h2>
              <p className="text-sm text-slate-600">
                Vakit namazı ile doğru rekât dağılımını eşleştir.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700 tabular-nums">
                Hamle: <strong>{moves}</strong> · Eşleşen:{' '}
                <strong>
                  {matchedPairIds.length}/{REKAT_MATCH_PAIRS.length}
                </strong>
              </span>
              <button
                type="button"
                onClick={resetMatch}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Karıştır
              </button>
            </div>
          </div>

          {matchedPairIds.length === REKAT_MATCH_PAIRS.length && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-emerald-700 shrink-0" />
                <p className="text-sm font-medium text-emerald-950">
                  Tebrikler! Tüm namazları {moves} hamlede eşleştirdin.
                </p>
              </div>
              <button
                type="button"
                onClick={resetMatch}
                className="min-h-[40px] px-3.5 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                Tekrar Oyna
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {deck.map((card) => {
              const isMatched = matchedPairIds.includes(card.pairId);
              const isOpen = flippedUids.includes(card.uid) || isMatched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlip(card)}
                  className={`min-h-[88px] p-3 rounded-xl border text-center flex items-center justify-center transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                      : isOpen
                      ? 'bg-teal-50 border-teal-700 text-teal-950 font-semibold'
                      : 'bg-[#FAF9F6] border-stone-200 text-slate-500 hover:border-teal-700'
                  }`}
                >
                  <span className="text-xs sm:text-sm leading-snug">
                    {isOpen ? card.text : 'Kartı Aç'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Game 2: 12 Farz Sort */}
      {activeGame === 'sort' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                12 Farz Ayırma Atölyesi
              </h2>
              <p className="text-sm text-slate-600">
                Her maddenin Namazın Dışındaki Şart mı yoksa İçindeki Rükün mü olduğunu seç.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-700 tabular-nums">
                Doğru: <strong>{sortCorrectCount} / 12</strong> ({sortAnsweredCount}{' '}
                yanıtlandı)
              </span>
              <button
                type="button"
                onClick={() => setSortPicks({})}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 hover:bg-stone-50 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Sıfırla
              </button>
            </div>
          </div>

          <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
            {FARZ_SORT_ITEMS.map((item) => {
              const picked = sortPicks[item.id];
              const isCorrect = picked === item.category;
              return (
                <div
                  key={item.id}
                  className="p-3.5 sm:p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {item.label}
                      </span>
                      {picked &&
                        (isCorrect ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-700" />
                        ))}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{item.hint}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handlePickSort(item.id, 'dis')}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        picked === 'dis'
                          ? isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:border-stone-400'
                      }`}
                    >
                      Dışındaki Şart
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePickSort(item.id, 'ic')}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        picked === 'ic'
                          ? isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : 'bg-rose-50 border-rose-500 text-rose-900'
                          : 'bg-[#FAF9F6] border-stone-200 text-slate-700 hover:border-stone-400'
                      }`}
                    >
                      İçindeki Rükün
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Game 3: Speed Quiz */}
      {activeGame === 'quiz' && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                45 Saniyelik Hızlı Bilgi Yarışması
              </h2>
              <p className="text-sm text-slate-600">
                Her doğru cevap +10 puan, 3 ve üzeri seri +5 bonus puan kazandırır.
              </p>
            </div>
            <div className="flex items-center gap-4 tabular-nums text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <Clock className="w-4 h-4" />
                {timeLeft} sn
              </span>
              <span className="text-teal-900">Puan: {quizScore}</span>
              <span className="text-slate-600">Seri: {streak}</span>
            </div>
          </div>

          {!quizRunning && !quizFinished && (
            <div className="py-8 text-center space-y-4">
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Hazır olduğunda başlat butonuna bas ve 45 saniyede 10 hızlı soruyu yanıtla.
              </p>
              <button
                type="button"
                onClick={startQuiz}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-900 text-white text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
              >
                Yarışmayı Başlat
              </button>
            </div>
          )}

          {quizRunning && (
            <div className="space-y-4">
              <p className="text-xs text-slate-500 tabular-nums">
                Soru {quizIdx + 1} / {SPEED_QUESTIONS.length}
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                {SPEED_QUESTIONS[quizIdx].q}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPEED_QUESTIONS[quizIdx].options.map((opt, oi) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => answerSpeedQuiz(oi)}
                    className="min-h-[48px] text-left px-4 py-3 rounded-xl border border-stone-200 bg-[#FAF9F6] text-sm font-medium text-slate-900 hover:border-teal-800 hover:bg-teal-50 transition-colors cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {quizFinished && (
            <div className="py-6 text-center space-y-4">
              <Trophy className="w-8 h-8 text-amber-600 mx-auto" />
              <h3 className="text-2xl font-semibold text-slate-900 tabular-nums">
                Toplam Puanın: {quizScore}
              </h3>
              <p className="text-sm text-slate-600">
                En yüksek puanın: {progress.gameBestQuizScore ?? quizScore} puan
              </p>
              <button
                type="button"
                onClick={startQuiz}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-teal-900 text-white text-sm font-semibold hover:bg-teal-800 transition-colors cursor-pointer"
              >
                Tekrar Yarış
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
