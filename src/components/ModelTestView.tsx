import React, { useEffect, useState } from 'react';
import { ClipboardCheck, Clock, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { MODEL_TESTS, ModelTestSet } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export const ModelTestView: React.FC = () => {
  const { t } = useLanguage();
  const [activeSet, setActiveSet] = useState<ModelTestSet | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  useEffect(() => {
    if (!activeSet || submitted) return;
    if (secondsLeft <= 0) {
      setSubmitted(true);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeSet, submitted, secondsLeft]);

  const startTest = (set: ModelTestSet) => {
    setActiveSet(set);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(set.durationMinutes * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const score = activeSet
    ? activeSet.questions.reduce(
        (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
        0,
      )
    : 0;

  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#6D28D9] uppercase tracking-wider">
            {t('ইন্টার‍্যাক্টিভ মূল্যায়ন', 'Interactive Assessment')}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F275C] mt-1">
            {t('অনলাইন মডেল টেস্ট', 'Online Model Test')}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {t(
              'এসএসসি, এইচএসসি, বিশ্ববিদ্যালয় ভর্তি এবং বিসিএস/ব্যাংক পরীক্ষার সময়বদ্ধ এমসিকিউ অনুশীলন করুন।',
              'Practice timed MCQ exams for SSC, HSC, University Admission, and BCS/Bank Jobs with instant explanations.',
            )}
          </p>
        </div>

        {activeSet && (
          <button
            type="button"
            onClick={() => setActiveSet(null)}
            className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
          >
            {t('অন্য পরীক্ষা বেছে নিন', 'Choose Another Test')}
          </button>
        )}
      </div>

      {!activeSet ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODEL_TESTS.map((test) => (
            <article
              key={test.id}
              className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between gap-6 hover:shadow-md transition-all"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-xl bg-[#F3EFFE] text-[#6D28D9] flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#0F275C]">
                  {test.title}
                </h2>
                <p className="text-sm text-slate-600">{test.subtitle}</p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {test.questions.length} {t('প্রশ্ন', 'Questions')} · {test.durationMinutes}{' '}
                  {t('মিনিট', 'Minutes')} · {test.totalMarks} {t('নম্বর', 'Marks')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startTest(test)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>{t('পরীক্ষা শুরু করুন', 'Start Test')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F275C]">
                {activeSet.title}
              </h2>
              <p className="text-xs text-slate-500">
                {t('উত্তর দেওয়া হয়েছে', 'Answered')} {Object.keys(answers).length} /{' '}
                {activeSet.questions.length}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F3EFFE] text-[#6D28D9] text-sm font-bold tabular-nums">
              <Clock className="w-4 h-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          </div>

          {submitted && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  {t('আপনার স্কোর', 'Your Score')}
                </p>
                <p className="font-display text-2xl font-extrabold text-[#0F275C] tabular-nums mt-0.5">
                  {score} / {activeSet.questions.length} {t('সঠিক', 'Correct')} (
                  {Math.round((score / activeSet.questions.length) * 100)}%)
                </p>
              </div>
              <button
                type="button"
                onClick={() => startTest(activeSet)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t('পুনরায় পরীক্ষা দিন', 'Retake Test')}</span>
              </button>
            </div>
          )}

          <div className="space-y-4">
            {activeSet.questions.map((q, idx) => {
              const chosen = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
                >
                  <p className="font-display text-base font-bold text-[#0F275C]">
                    {idx + 1}. {q.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let stateStyle =
                        'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                      if (submitted) {
                        if (isCorrect) {
                          stateStyle =
                            'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isSelected && !isCorrect) {
                          stateStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        }
                      } else if (isSelected) {
                        stateStyle =
                          'border-[#6D28D9] bg-[#F3EFFE] text-[#3B0764] font-semibold';
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`p-3.5 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors ${stateStyle}`}
                        >
                          <span>{opt}</span>
                          {submitted && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {submitted && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg">
                      <span className="font-semibold text-[#0F275C]">
                        {t('ব্যাখ্যা: ', 'Explanation: ')}
                      </span>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="px-6 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer"
              >
                {t('উত্তর জমা দিন', 'Submit Model Test')}
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
};
