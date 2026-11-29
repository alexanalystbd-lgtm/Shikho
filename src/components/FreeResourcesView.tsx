import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  FileText,
  Gift,
  CheckCircle2,
  Search,
  Sparkles,
  BookOpen,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { FREE_RESOURCES, FreeResourceItem, PageId } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface FreeResourcesViewProps {
  initialCategory?: string;
  onNavigate?: (page: PageId) => void;
}

export const FreeResourcesView: React.FC<FreeResourcesViewProps> = ({
  initialCategory = '',
  onNavigate,
}) => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState(() =>
    initialCategory.trim() ? initialCategory : 'All',
  );
  const [query, setQuery] = useState('');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [downloadDeltas, setDownloadDeltas] = useState<Record<string, number>>({});

  const categories = [
    { key: 'All', bn: 'সবগুলো', en: 'All' },
    { key: 'Free PDF Notes', bn: 'ফ্রি পিডিএফ নোট', en: 'Free PDF Notes' },
    { key: 'Free Ebooks', bn: 'ফ্রি ই-বুক', en: 'Free Ebooks' },
    { key: 'Previous Year Questions', bn: 'বিগত বছরের প্রশ্ন', en: 'Previous Year Questions' },
    { key: 'Exam Suggestions', bn: 'পরীক্ষার সাজেশন', en: 'Exam Suggestions' },
    { key: 'Syllabus & Suggestion', bn: 'সিলেবাস ও সাজেশন', en: 'Syllabus' },
    { key: 'Study Materials', bn: 'স্টাডি ম্যাটেরিয়ালস', en: 'Study Materials' },
    {
      key: 'Admission Preparation Resources',
      bn: 'ভর্তি প্রস্তুতি রিসোর্স',
      en: 'Admission Prep',
    },
  ];

  useEffect(() => {
    if (initialCategory.trim()) {
      const exists = categories.some((c) => c.key === initialCategory);
      setActiveCategory(exists ? initialCategory : 'All');
    }
  }, [initialCategory]);

  const totalDownloads = useMemo(() => {
    const base = FREE_RESOURCES.reduce((acc, r) => acc + r.downloads, 0);
    const added = Object.values(downloadDeltas).reduce((acc, n) => acc + n, 0);
    return base + added;
  }, [downloadDeltas]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FREE_RESOURCES.filter((item) => {
      const matchesCat =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.classLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, query]);

  const handleDownload = (item: FreeResourceItem) => {
    const content = [
      `EXPOSE FREE EDUCATIONAL RESOURCE`,
      `Title: ${item.title}`,
      `Category: ${item.category} | Level: ${item.classLabel}`,
      ``,
      `Overview:`,
      item.summary,
      ``,
      `Key Highlights:`,
      ...item.contentPreview,
      ``,
      `Visit Expose for full class handnotes, PDFs & job circulars.`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloadDeltas((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
    setDownloadedId(item.id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Open Study Library Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#16A34A]">
              <Gift className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>{t('১০০% ফ্রি স্টাডি লাইব্রেরি', 'Open Study Library · Zero Cost')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t(
                'ফ্রি পিডিএফ নোটস, বিগত প্রশ্ন, সিলেবাস ও পরীক্ষার সাজেশন',
                'Free PDF Notes, Past Questions, Syllabi & Suggestions',
              )}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-xl leading-relaxed">
              {t(
                'এসএসসি, এইচএসসি, বিশ্ববিদ্যালয় ভর্তি এবং বিসিএস ও ব্যাংক চাকরির পরীক্ষার জন্য প্রয়োজনীয় ফর্মুলা শিট, প্রশ্নব্যাংক ও সাজেশন ডাউনলোড করুন সম্পূর্ণ বিনামূল্যে।',
                'Download verified formula sheets, board & admission question archives, short syllabi, and career current-affairs digests at zero cost.',
              )}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/95 border border-[#DCEBFA] p-5 shadow-md grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#F0FDF4] border border-emerald-200/70 p-4">
                <p className="font-display text-xl font-extrabold text-[#16A34A] tabular-nums">
                  {FREE_RESOURCES.length}+
                </p>
                <p className="text-xs font-semibold text-[#1E2557] mt-0.5">
                  {t('ফ্রি পিডিএফ প্যাক', 'Free Resource Packs')}
                </p>
              </div>
              <div className="rounded-xl bg-[#EBF4FD] border border-[#DCEBFA] p-4">
                <p className="font-display text-xl font-extrabold text-[#2540C8] tabular-nums">
                  {totalDownloads.toLocaleString()}
                </p>
                <p className="text-xs font-semibold text-[#1E2557] mt-0.5">
                  {t('মোট ডাউনলোড', 'Total Downloads')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Filter Pills & Search Bar */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-4 space-y-3 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <p className="text-xs font-bold text-[#1E2557] uppercase tracking-wider">
              {t('রিসোর্স ক্যাটাগরি নির্বাচন করুন', 'Filter Free Resources')}
            </p>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#2540C8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('ফর্মুলা, প্রশ্ন, সাজেশন খুঁজুন...', 'Search formula, syllabus, DU...')}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8] focus:bg-white"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-[#2540C8] text-white shadow-xs'
                    : 'bg-[#F8FAFC] text-[#4B526E] hover:bg-[#FDF2F8] hover:text-[#C02080]'
                }`}
              >
                {lang === 'BN' ? cat.bn : cat.en}
              </button>
            ))}
          </div>
        </section>

        {/* Resources Grid */}
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center space-y-3">
            <FileText className="w-10 h-10 text-[#2540C8] mx-auto" />
            <p className="font-display text-base font-bold text-[#1E2557]">
              {t('কোনো রিসোর্স পাওয়া যায়নি', 'No free resources matched your filter')}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t('সব রিসোর্স দেখুন', 'Show All Resources')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => {
              const liveDownloads =
                item.downloads + (downloadDeltas[item.id] || 0);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-6 hover:shadow-md hover:border-[#2540C8]/30 transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F0FDF4] text-[#16A34A] font-bold">
                        <Gift className="w-3.5 h-3.5" />
                        <span>{item.category}</span>
                      </span>
                      <span className="text-[#5A5F76] font-semibold tabular-nums">
                        {item.format} · {item.size}
                      </span>
                    </div>

                    <h2 className="font-display text-lg font-bold text-[#1E2557]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#5A5F76]">{item.summary}</p>

                    <ul className="space-y-1.5 pt-1 text-xs text-[#4B526E]">
                      {item.contentPreview.map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#2540C8] shrink-0 mt-0.5" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#ECEEF6]">
                    <span className="text-xs font-medium text-[#5A5F76] tabular-nums">
                      {liveDownloads.toLocaleString()} {t('ডাউনলোড', 'downloads')} ·{' '}
                      {item.classLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white text-xs font-semibold transition-colors cursor-pointer ${
                        downloadedId === item.id
                          ? 'bg-[#16A34A] hover:bg-[#C02080]'
                          : 'bg-[#2540C8] hover:bg-[#C02080]'
                      }`}
                    >
                      {downloadedId === item.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t('ডাউনলোড হয়েছে', 'Downloaded')}</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" />
                          <span>{t('ফ্রি ডাউনলোড', 'Download Free')}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Request Notes / Explore Paid Ebooks Banner */}
        {onNavigate && (
          <section className="rounded-3xl bg-[#FFF7E3] border border-[#F4E5BD] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C02080] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>{t('আরও স্টাডি ম্যাটেরিয়াল প্রয়োজন?', 'Need Full Chapter Handnotes?')}</span>
              </div>
              <h2 className="font-display text-xl font-extrabold text-[#1E2557]">
                {t(
                  'সম্পূর্ণ রঙিন হ্যান্ডনোট বা নির্দিষ্ট অধ্যায়ের সাজেশন অনুরোধ করুন',
                  'Explore Complete Premium Handnotes or Request Specific Notes',
                )}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('ebooks')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t('প্রিমিয়াম ই-বুক দেখুন', 'Browse Ebook Store')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080] text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{t('নোট অনুরোধ করুন', 'Request Notes')}</span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
