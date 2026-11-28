import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheck,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Award,
  Timer,
  BookOpen,
} from 'lucide-react';
import { MODEL_TESTS, ModelTestSet } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface ModelTestViewProps {
  initialFilter?: string;
}

type TestFilterId =
  | 'all'
  | 'ssc-hsc'
  | 'admission'
  | 'medical-eng'
  | 'job-prep'
  | 'english-gk';

export const ModelTestView: React.FC<ModelTestViewProps> = ({
  initialFilter = '',
}) => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<TestFilterId>(() => {
    const lower = initialFilter.toLowerCase();
    if (
      lower === 'ssc-hsc' ||
      lower === 'admission' ||
      lower === 'medical-eng' ||
      lower === 'job-prep' ||
      lower === 'english-gk'
    ) {
      return lower;
    }
    return 'all';
  });

  const [activeSet, setActiveSet] = useState<ModelTestSet | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);

  useEffect(() => {
    const lower = initialFilter.toLowerCase();
    if (
      lower === 'ssc-hsc' ||
      lower === 'admission' ||
      lower === 'medical-eng' ||
      lower === 'job-prep' ||
      lower === 'english-gk'
    ) {
      setActiveFilter(lower);
      setActiveSet(null);
    }
  }, [initialFilter]);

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

  const filteredTests = useMemo(() => {
    if (activeFilter === 'all') return MODEL_TESTS;
    return MODEL_TESTS.filter((m) => m.categoryTag === activeFilter);
  }, [activeFilter]);

  const startTest = (set: ModelTestSet) => {
    setActiveSet(set);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(set.durationMinutes * 60);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const answeredCount = Object.keys(answers).length;
  const wrongCount = activeSet
    ? activeSet.questions.reduce((acc, q) => {
        const chosen = answers[q.id];
        return chosen !== undefined && chosen !== q.correctIndex ? acc + 1 : acc;
      }, 0)
    : 0;
  const unansweredCount = activeSet
    ? activeSet.questions.length - answeredCount
    : 0;

  const tagMeta: Record<
    ModelTestSet['categoryTag'],
    { bn: string; en: string; badgeClass: string }
  > = {
    'ssc-hsc': {
      bn: 'এসএসসি ও এইচএসসি',
      en: 'SSC & HSC',
      badgeClass: 'bg-[#EFF6FF] text-[#2563EB]',
    },
    admission: {
      bn: 'বিশ্ববিদ্যালয় ভর্তি',
      en: 'University Admission',
      badgeClass: 'bg-[#F5F3FF] text-[#7C3AED]',
    },
    'medical-eng': {
      bn: 'মেডিকেল ও ইঞ্জিনিয়ারিং',
      en: 'Medical & Engineering',
      badgeClass: 'bg-[#FEF2F2] text-[#DC2626]',
    },
    'job-prep': {
      bn: 'বিসিএস ও ব্যাংক',
      en: 'BCS & Bank Job',
      badgeClass: 'bg-[#F0FDFA] text-[#0D9488]',
    },
    'english-gk': {
      bn: 'ইংরেজি ও সাধারণ জ্ঞান',
      en: 'English & GK · Phase 2',
      badgeClass: 'bg-[#FDF2F8] text-[#C02080]',
    },
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Sky-Blue Exam Hall Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <Sparkles className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('ইন্টার‍্যাক্টিভ অনলাইন পরীক্ষার হল', 'Interactive Assessment Hall')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t(
                'টাইমার ও তাৎক্ষণিক ব্যাখ্যাসহ অনলাইন মডেল টেস্ট',
                'Online Model Tests with Live Timer & Instant Explanations',
              )}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-xl leading-relaxed">
              {t(
                'এসএসসি, এইচএসসি, বিশ্ববিদ্যালয়, মেডিকেল, ইঞ্জিনিয়ারিং এবং বিসিএস ও ব্যাংক চাকরির প্রস্তুতি যাচাই করুন রিয়েল-টাইম এমসিকিউ পরীক্ষার মাধ্যমে।',
                'Simulate exam-hall pressure across SSC, HSC, University, Medical, Engineering, and BCS/Bank tracks with automatic scoring and answer explanations.',
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            {activeSet ? (
              <div className="rounded-2xl bg-white border border-[#DCEBFA] p-5 shadow-md flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold text-[#2540C8] uppercase tracking-wider">
                    {t('চলমান পরীক্ষা', 'Active Exam Session')}
                  </p>
                  <p className="font-display text-base font-extrabold text-[#1E2557] mt-0.5">
                    {activeSet.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveSet(null)}
                    className="mt-2.5 text-xs font-bold text-[#C02080] hover:underline cursor-pointer"
                  >
                    ← {t('সব মডেল টেস্টে ফিরে যান', 'Back to All Model Tests')}
                  </button>
                </div>
                <span className="w-12 h-12 rounded-xl bg-[#EBF4FD] text-[#2540C8] flex items-center justify-center shrink-0">
                  <Timer className="w-6 h-6" />
                </span>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    icon: ClipboardCheck,
                    val: `${MODEL_TESTS.length}`,
                    label: t('পরীক্ষার সেট', 'Exam Tracks'),
                  },
                  {
                    icon: Timer,
                    val: t('লাইভ', 'Live'),
                    label: t('কাউন্টডাউন টাইমার', 'Timed Mode'),
                  },
                  {
                    icon: Award,
                    val: '100%',
                    label: t('ব্যাখ্যাসহ উত্তর', 'Full Solutions'),
                  },
                ].map(({ icon: Icon, val, label }) => (
                  <div
                    key={label}
                    className="rounded-2xl bg-white/95 border border-[#DCEBFA] p-4 text-center shadow-xs space-y-1.5"
                  >
                    <Icon className="w-5 h-5 text-[#2540C8] mx-auto" />
                    <p className="font-display text-lg font-extrabold text-[#1E2557] tabular-nums">
                      {val}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A5F76]">{label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {!activeSet ? (
          <>
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white border border-[#E2E8F0] rounded-2xl w-fit shadow-xs">
              {[
                { id: 'all' as const, bn: 'সব মডেল টেস্ট', en: 'All Tests' },
                { id: 'ssc-hsc' as const, bn: 'এসএসসি ও এইচএসসি', en: 'SSC & HSC' },
                { id: 'admission' as const, bn: 'বিশ্ববিদ্যালয় ভর্তি', en: 'University' },
                { id: 'medical-eng' as const, bn: 'মেডিকেল ও প্রকৌশল', en: 'Medical & Eng' },
                { id: 'job-prep' as const, bn: 'বিসিএস ও ব্যাংক', en: 'BCS & Bank' },
                { id: 'english-gk' as const, bn: 'ইংরেজি ও GK', en: 'English & GK' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-[#2540C8] text-white shadow-xs'
                      : 'text-[#4B526E] hover:text-[#1E2557] hover:bg-[#F4F5FA]'
                  }`}
                >
                  {lang === 'BN' ? tab.bn : tab.en}
                </button>
              ))}
            </div>

            {/* Model Test Set Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTests.map((test) => {
                const meta = tagMeta[test.categoryTag];
                return (
                  <article
                    key={test.id}
                    className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col justify-between gap-6 hover:shadow-lg hover:border-[#2540C8]/35 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${meta.badgeClass}`}
                        >
                          <ClipboardCheck className="w-3.5 h-3.5" />
                          <span>{lang === 'BN' ? meta.bn : meta.en}</span>
                        </span>
                        <span className="text-[11px] font-semibold text-[#5A5F76] tabular-nums">
                          {test.durationMinutes} {t('মিনিট', 'min')}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-bold text-[#1E2557]">
                        {test.title}
                      </h2>
                      <p className="text-sm text-[#5A5F76]">{test.subtitle}</p>

                      <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-[#4B526E]">
                        <div className="rounded-xl bg-[#F8FAFC] border border-[#ECEEF6] px-3 py-2 tabular-nums">
                          <span className="font-bold text-[#1E2557]">
                            {test.questions.length}
                          </span>{' '}
                          {t('টি এমসিকিউ', 'MCQs')}
                        </div>
                        <div className="rounded-xl bg-[#F8FAFC] border border-[#ECEEF6] px-3 py-2 tabular-nums">
                          <span className="font-bold text-[#1E2557]">
                            {test.totalMarks}
                          </span>{' '}
                          {t('পূর্ণমান', 'Marks')}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => startTest(test)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>{t('পরীক্ষা শুরু করুন', 'Start Test')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Live Exam HUD */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4 sticky top-20 z-20 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1E2557]">
                    {activeSet.title}
                  </h2>
                  <p className="text-xs text-[#5A5F76] tabular-nums">
                    {t('উত্তর দেওয়া হয়েছে', 'Answered')} {answeredCount} /{' '}
                    {activeSet.questions.length}
                  </p>
                </div>

                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold tabular-nums border ${
                    secondsLeft <= 60 && !submitted
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-[#EBF4FD] border-[#DCEBFA] text-[#2540C8]'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(secondsLeft)}</span>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold">
                    {submitted
                      ? t('সমাপ্ত', 'ENDED')
                      : secondsLeft <= 60
                        ? t('▲ শেষ মিনিট', '▲ < 1 MIN')
                        : t('● সক্রিয়', '● ACTIVE')}
                  </span>
                </div>
              </div>

              {/* Progress Bar + Question Navigator Pills */}
              <div className="space-y-2.5">
                <div className="w-full h-2 rounded-full bg-[#ECEEF6] overflow-hidden">
                  <div
                    className="h-full bg-[#2540C8] transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (answeredCount / activeSet.questions.length) * 100,
                      )}%`,
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeSet.questions.map((q, idx) => {
                    const isAns = answers[q.id] !== undefined;
                    const isRight = submitted && answers[q.id] === q.correctIndex;
                    const isWrong =
                      submitted && isAns && answers[q.id] !== q.correctIndex;
                    let pillStyle = 'bg-[#F4F5FA] text-[#4B526E] border-[#E2E8F0]';
                    if (submitted) {
                      if (isRight) pillStyle = 'bg-emerald-600 text-white border-emerald-600';
                      else if (isWrong) pillStyle = 'bg-rose-600 text-white border-rose-600';
                    } else if (isAns) {
                      pillStyle = 'bg-[#2540C8] text-white border-[#2540C8]';
                    }
                    return (
                      <a
                        key={q.id}
                        href={`#question-${q.id}`}
                        className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center tabular-nums ${pillStyle}`}
                      >
                        {idx + 1}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Post-Submit Score Breakdown */}
            {submitted && (
              <div className="bg-white rounded-2xl border border-[#DCEBFA] p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-[#C02080] uppercase tracking-wider">
                      {t('মূল্যায়ন ফলাফল', 'Assessment Summary')}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2557] tabular-nums mt-0.5">
                      {score} / {activeSet.questions.length} {t('সঠিক', 'Correct')} (
                      {Math.round((score / activeSet.questions.length) * 100)}%)
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => startTest(activeSet)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{t('পুনরায় পরীক্ষা দিন', 'Retake Test')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveSet(null)}
                      className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] hover:bg-[#F4F5FA] text-[#1E2557] text-xs font-semibold cursor-pointer"
                    >
                      {t('অন্য পরীক্ষা', 'All Tests')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#ECEEF6] text-center text-xs">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-emerald-900">
                    <p className="font-display text-lg font-extrabold tabular-nums">
                      {score}
                    </p>
                    <p className="font-semibold">{t('● সঠিক উত্তর', '● Correct')}</p>
                  </div>
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-rose-900">
                    <p className="font-display text-lg font-extrabold tabular-nums">
                      {wrongCount}
                    </p>
                    <p className="font-semibold">{t('▲ ভুল উত্তর', '▲ Incorrect')}</p>
                  </div>
                  <div className="rounded-xl bg-slate-100 border border-slate-200 p-3 text-slate-700">
                    <p className="font-display text-lg font-extrabold tabular-nums">
                      {unansweredCount}
                    </p>
                    <p className="font-semibold">{t('উত্তরহীন', 'Skipped')}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Questions List */}
            <div className="space-y-4">
              {activeSet.questions.map((q, idx) => {
                const chosen = answers[q.id];
                return (
                  <div
                    id={`question-${q.id}`}
                    key={q.id}
                    className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4 scroll-mt-44"
                  >
                    <p className="font-display text-base font-bold text-[#1E2557]">
                      <span className="text-[#2540C8] mr-1.5 tabular-nums">
                        {idx + 1}.
                      </span>
                      {q.question}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const letter = String.fromCharCode(65 + optIdx);
                        const isSelected = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let stateStyle =
                          'border-[#E2E8F0] bg-white text-[#1F243D] hover:bg-[#F8FAFC] hover:border-[#2540C8]/40';
                        if (submitted) {
                          if (isCorrect) {
                            stateStyle =
                              'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            stateStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                          }
                        } else if (isSelected) {
                          stateStyle =
                            'border-[#2540C8] bg-[#EBF4FD] text-[#1E2557] font-semibold ring-1 ring-[#2540C8]';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                            }
                            className={`p-3.5 rounded-xl border text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${stateStyle}`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 ${
                                  isSelected && !submitted
                                    ? 'bg-[#2540C8] text-white'
                                    : 'bg-[#F4F5FA] text-[#4B526E]'
                                }`}
                              >
                                {letter}
                              </span>
                              <span>{opt}</span>
                            </span>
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
                      <div className="text-xs text-[#4B526E] bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 rounded-xl flex items-start gap-2">
                        <BookOpen className="w-4 h-4 text-[#2540C8] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#1E2557]">
                            {t('ব্যাখ্যা: ', 'Explanation: ')}
                          </span>
                          {q.explanation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!submitted && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  {t('উত্তর জমা দিন ও ফলাফল দেখুন', 'Submit Model Test')}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
