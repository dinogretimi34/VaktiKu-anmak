import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Gamepad2,
  RotateCcw,
} from 'lucide-react';
import dailyAyetImg from '../assets/images/daily_ayet_illumination_1796822438121.jpg';
import { getTodaysWisdom, TOPIC_SECTIONS } from '../data/namazCurriculum';
import { DailyWisdom, StudentProgress, StudentTab } from '../types';

interface DailyWisdomViewProps {
  studentName: string;
  wisdomPool: DailyWisdom[];
  progress: StudentProgress;
  onNavigate: (tab: StudentTab) => void;
}

export const DailyWisdomView: React.FC<DailyWisdomViewProps> = ({
  studentName,
  wisdomPool,
  progress,
  onNavigate,
}) => {
  const [dayOffset, setDayOffset] = useState(0);
  const { wisdom, dateLabel, dayIndex } = getTodaysWisdom(wisdomPool, dayOffset);

  const prePct =
    progress.preTestScore !== undefined && progress.preTestTotal
      ? Math.round((progress.preTestScore / progress.preTestTotal) * 100)
      : null;
  const postPct =
    progress.postTestScore !== undefined && progress.postTestTotal
      ? Math.round((progress.postTestScore / progress.postTestTotal) * 100)
      : null;

  return (
    <div className="space-y-8">
      {/* Header & Date Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <p className="text-sm font-medium text-teal-800">
            Hoş geldin, {studentName}
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 mt-1 text-balance">
            Günün Ayeti ve Hadisi
          </h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Tema: {wisdom.theme}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Gün {dayIndex} / {wisdomPool.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDayOffset((d) => d - 1)}
            aria-label="Önceki gün"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white text-slate-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {dayOffset !== 0 && (
            <button
              type="button"
              onClick={() => setDayOffset(0)}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-xs font-medium text-slate-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Bugüne Dön
            </button>
          )}
          <button
            type="button"
            onClick={() => setDayOffset((d) => d + 1)}
            aria-label="Sonraki gün"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white text-slate-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Illuminated Daily Ayet & Hadith Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-gradient-to-r from-teal-900 via-teal-800 to-amber-800">
          <img
            src={dailyAyetImg}
            alt="Geleneksel tezhip süslemeli günlük ayet ve hadis çerçevesi"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-95"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent flex items-end p-5 sm:p-6">
            <div>
              <p className="text-xs font-medium text-amber-200">
                {dayOffset === 0
                  ? 'Her gün otomatik yenilenen günlük okuma'
                  : `${dayOffset > 0 ? '+' : ''}${dayOffset} gün önizleme`}
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-white mt-0.5">
                {wisdom.theme}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-teal-800">
                  Günün Ayet-i Kerimesi
                </p>
                <blockquote className="mt-3 text-lg font-medium text-slate-900 leading-relaxed">
                  “{wisdom.ayahText}”
                </blockquote>
              </div>
              <p className="mt-4 text-xs text-slate-500 font-medium">
                {wisdom.ayahSource}
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-800">
                  Günün Hadis-i Şerifi
                </p>
                <blockquote className="mt-3 text-lg font-medium text-slate-900 leading-relaxed">
                  “{wisdom.hadithText}”
                </blockquote>
              </div>
              <p className="mt-4 text-xs text-slate-500 font-medium">
                {wisdom.hadithSource}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-teal-950 text-white p-5 sm:p-6">
            <p className="text-xs font-medium text-teal-200">
              Çocuklar İçin Günün Düşüncesi
            </p>
            <p className="mt-2 text-sm sm:text-base text-stone-100 leading-relaxed">
              {wisdom.childLesson}
            </p>
          </div>
        </div>
      </div>

      {/* Student Progress KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Tamamlanan Konular</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.studiedTopicIds.length} / {TOPIC_SECTIONS.length}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Ön Test Başarısı</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {prePct !== null ? `%${prePct}` : 'Çözülmedi'}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Yazılı Hazırlık Puanı</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {progress.writtenScore !== undefined
              ? `${progress.writtenScore} / ${progress.writtenTotal ?? 100}`
              : 'Çözülmedi'}
          </p>
        </div>
        <div className="bg-white border border-stone-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Son Test Başarısı</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
            {postPct !== null ? `%${postPct}` : 'Çözülmedi'}
          </p>
        </div>
      </div>

      {/* Quick Start Actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">
          Çalışma Adımların
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('pretest')}
            className="text-left bg-white border border-stone-200 rounded-xl p-4 hover:border-teal-800 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-5 h-5 text-teal-800" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              1. Ön Testi Çöz
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Çalışmaya başlamadan önce bilgilerini ölç.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('topics')}
            className="text-left bg-white border border-stone-200 rounded-xl p-4 hover:border-teal-800 transition-colors cursor-pointer"
          >
            <BookOpen className="w-5 h-5 text-teal-800" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              2. Konu Tekrarı Yap
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Abdest, 12 farz ve rekât tablosunu incele.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('written')}
            className="text-left bg-white border border-stone-200 rounded-xl p-4 hover:border-teal-800 transition-colors cursor-pointer"
          >
            <FileText className="w-5 h-5 text-amber-700" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              3. Yazılıya Hazırlan
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Boşluk doldurma, D/Y ve klasik yazılı provası.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="text-left bg-white border border-stone-200 rounded-xl p-4 hover:border-teal-800 transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5 text-teal-800" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              4. Oyunlarla Pekiştir
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Rekât eşleştirme ve farz ayırma oyunları oyna.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
