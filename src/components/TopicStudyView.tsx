import React, { useState } from 'react';
import { CheckCircle2, Circle, Layers } from 'lucide-react';
import { TOPIC_SECTIONS } from '../data/namazCurriculum';

interface TopicStudyViewProps {
  studiedTopicIds: string[];
  onToggleStudied: (topicId: string) => void;
}

export const TopicStudyView: React.FC<TopicStudyViewProps> = ({
  studiedTopicIds,
  onToggleStudied,
}) => {
  const [activeId, setActiveId] = useState(TOPIC_SECTIONS[0].id);
  const [farzFilter, setFarzFilter] = useState<'dis' | 'ic'>('dis');
  const [onlyFardInTable, setOnlyFardInTable] = useState(false);
  const [checkedAbdest, setCheckedAbdest] = useState<Record<number, boolean>>({});
  const [pickedCheckOpt, setPickedCheckOpt] = useState<Record<string, number>>({});

  const topic =
    TOPIC_SECTIONS.find((t) => t.id === activeId) ?? TOPIC_SECTIONS[0];
  const isStudied = studiedTopicIds.includes(topic.id);
  const pickedOpt = pickedCheckOpt[topic.id];

  const totalFarz =
    topic.rekatTable?.reduce((acc, r) => acc + r.fard, 0) ?? 0;
  const totalAll =
    topic.rekatTable?.reduce((acc, r) => acc + r.total, 0) ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            5. Sınıf Namaz Ünitesi Konu Çalışma
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Başlıkları sırayla incele, tablo ve etkinlikleri dene, konuyu tamamla.
          </p>
        </div>
        <div className="text-sm font-medium text-slate-700 tabular-nums shrink-0">
          Tamamlanan: {studiedTopicIds.length} / {TOPIC_SECTIONS.length} bölüm
        </div>
      </div>

      {/* Topic Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {TOPIC_SECTIONS.map((sec) => {
          const active = sec.id === topic.id;
          const done = studiedTopicIds.includes(sec.id);
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveId(sec.id)}
              className={`min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-teal-900 text-white border-teal-900'
                  : 'bg-white text-slate-700 border-stone-200 hover:border-stone-400'
              }`}
            >
              <span className="tabular-nums opacity-75">{sec.order}.</span>
              <span>{sec.title.split(':')[0]}</span>
              {done && (
                <CheckCircle2
                  className={`w-4 h-4 ${
                    active ? 'text-teal-200' : 'text-emerald-700'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Topic Content */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-stone-100 pb-5">
          <div>
            <p className="text-xs font-semibold text-teal-800">
              Bölüm {topic.order} · {topic.subtitle}
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mt-1">
              {topic.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
              {topic.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleStudied(topic.id)}
            className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isStudied
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : 'bg-[#FAF9F6] text-slate-800 border-stone-300 hover:bg-stone-100'
            }`}
          >
            {isStudied ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                Tamamlandı
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 text-slate-400" />
                Tamamlandı İşaretle
              </>
            )}
          </button>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topic.keyPoints.map((kp) => (
            <div
              key={kp.title}
              className="rounded-xl bg-[#FAF9F6] border border-stone-200 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {kp.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {kp.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Abdest Checklist */}
        {topic.abdestSteps && (
          <div className="pt-2 space-y-3">
            <h3 className="text-base font-semibold text-slate-900">
              Adım Adım Abdest Sırası (Tıklayarak Takip Et)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {topic.abdestSteps.map((step, idx) => {
                const checked = !!checkedAbdest[idx];
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() =>
                      setCheckedAbdest((prev) => ({
                        ...prev,
                        [idx]: !prev[idx],
                      }))
                    }
                    className={`min-h-[44px] text-left flex items-center gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-teal-50 border-teal-300 text-teal-950'
                        : 'bg-white border-stone-200 text-slate-800 hover:bg-stone-50'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-md bg-stone-100 text-xs font-semibold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-sm">{step}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive 12 Farz Comparison */}
        {topic.farzDis && topic.farzIc && (
          <div className="pt-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-800" />
                <h3 className="text-base font-semibold text-slate-900">
                  Namazın 12 Farzını İncele
                </h3>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-stone-100 border border-stone-200 self-start">
                <button
                  type="button"
                  onClick={() => setFarzFilter('dis')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    farzFilter === 'dis'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Dışındaki 6 Şart
                </button>
                <button
                  type="button"
                  onClick={() => setFarzFilter('ic')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    farzFilter === 'ic'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  İçindeki 6 Rükün
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(farzFilter === 'dis' ? topic.farzDis : topic.farzIc).map(
                (item, idx) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4"
                  >
                    <p className="text-xs font-mono text-teal-800 tabular-nums">
                      {farzFilter === 'dis' ? 'Dış Şart' : 'İç Rükün'} 0
                      {idx + 1}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.meaning}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Interactive Rekat Table */}
        {topic.rekatTable && (
          <div className="pt-2 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-900">
                Vakit Namazları ve Vitir Rekât Tablosu
              </h3>
              <button
                type="button"
                onClick={() => setOnlyFardInTable((v) => !v)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-slate-800 hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start"
              >
                {onlyFardInTable
                  ? 'Tüm Rekâtları Göster (40)'
                  : 'Sadece Farzları Vurgula (17)'}
              </button>
            </div>

            <div className="overflow-x-auto border border-stone-200 rounded-xl">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#FAF9F6] border-b border-stone-200 text-xs text-slate-600">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Namaz Vakti</th>
                    <th className="py-3 px-3 font-semibold text-right tabular-nums">
                      İlk Sünnet
                    </th>
                    <th className="py-3 px-3 font-semibold text-right tabular-nums">
                      Farz
                    </th>
                    <th className="py-3 px-3 font-semibold text-right tabular-nums">
                      Son Sünnet
                    </th>
                    <th className="py-3 px-3 font-semibold text-right tabular-nums">
                      Vacip
                    </th>
                    <th className="py-3 px-4 font-semibold text-right tabular-nums">
                      Toplam
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {topic.rekatTable.map((row) => (
                    <tr key={row.prayer} className="hover:bg-stone-50/70">
                      <td className="py-3 px-4">
                        <span className="font-semibold text-slate-900 block">
                          {row.prayer}
                        </span>
                        <span className="text-xs text-slate-500">
                          {row.note}
                        </span>
                      </td>
                      <td
                        className={`py-3 px-3 text-right tabular-nums ${
                          onlyFardInTable ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {row.firstSunnah}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums font-semibold text-teal-900">
                        {row.fard}
                      </td>
                      <td
                        className={`py-3 px-3 text-right tabular-nums ${
                          onlyFardInTable ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {row.lastSunnah}
                      </td>
                      <td
                        className={`py-3 px-3 text-right tabular-nums ${
                          onlyFardInTable ? 'text-slate-300' : 'text-amber-800 font-medium'
                        }`}
                      >
                        {row.wajib}
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums font-bold text-slate-900">
                        {onlyFardInTable ? row.fard : row.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#FAF9F6] border-t border-stone-200 font-semibold text-slate-900">
                  <tr>
                    <td className="py-3 px-4">Günlük Genel Toplam</td>
                    <td colSpan={4} className="py-3 px-3 text-right text-xs text-slate-500 font-normal">
                      {onlyFardInTable ? '5 Vakit Farz Toplamı' : 'Sünnet + Farz + Vitir'}
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-teal-900">
                      {onlyFardInTable ? `${totalFarz} Rekât` : `${totalAll} Rekât`}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* Special Prayers */}
        {topic.specialPrayers && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {topic.specialPrayers.map((sp) => (
              <div
                key={sp.name}
                className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-slate-900">
                    {sp.name}
                  </h3>
                  <span className="text-xs font-medium text-teal-800">
                    {sp.ruling}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {sp.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Mini Topic Check Question */}
        <div className="border-t border-stone-200 pt-5 space-y-3">
          <p className="text-xs font-semibold text-amber-800">
            Konu Sonu Kontrol Sorusu
          </p>
          <p className="text-sm sm:text-base font-semibold text-slate-900">
            {topic.checkQuestion.question}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {topic.checkQuestion.options.map((opt, idx) => {
              const selected = pickedOpt === idx;
              const isCorrect = idx === topic.checkQuestion.correctIndex;
              let style =
                'bg-white border-stone-200 text-slate-800 hover:border-stone-400';
              if (pickedOpt !== undefined) {
                if (isCorrect) {
                  style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                } else if (selected) {
                  style = 'bg-rose-50 border-rose-400 text-rose-950';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() =>
                    setPickedCheckOpt((prev) => ({
                      ...prev,
                      [topic.id]: idx,
                    }))
                  }
                  className={`min-h-[44px] text-left px-4 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer ${style}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {pickedOpt !== undefined && (
            <p
              className={`text-sm p-3 rounded-xl border ${
                pickedOpt === topic.checkQuestion.correctIndex
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {pickedOpt === topic.checkQuestion.correctIndex
                ? topic.checkQuestion.feedback
                : `Tekrar düşünelim: ${topic.checkQuestion.feedback}`}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
