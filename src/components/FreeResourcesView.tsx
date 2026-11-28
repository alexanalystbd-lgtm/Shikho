import React, { useState } from 'react';
import { Download, FileText, Gift, CheckCircle2 } from 'lucide-react';
import { FREE_RESOURCES, FreeResourceItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export const FreeResourcesView: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const categories = [
    { key: 'All', bn: 'সবগুলো', en: 'All' },
    { key: 'Free PDF Notes', bn: 'ফ্রি পিডিএফ নোট', en: 'Free PDF Notes' },
    { key: 'Previous Year Questions', bn: 'বিগত বছরের প্রশ্ন', en: 'Previous Year Questions' },
    { key: 'Syllabus & Suggestion', bn: 'সিলেবাস ও সাজেশন', en: 'Syllabus & Suggestion' },
    { key: 'Study Materials', bn: 'স্টাডি ম্যাটেরিয়ালস', en: 'Study Materials' },
  ];

  const items = FREE_RESOURCES.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory,
  );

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

    setDownloadedId(item.id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="pb-6 border-b border-slate-200">
        <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
          {t('উন্মুক্ত স্টাডি লাইব্রেরি', 'Open Study Library')}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F275C] mt-1">
          {t('ফ্রি পিডিএফ নোটস, প্রশ্ন ও সাজেশন', 'Free PDF Notes, Questions & Suggestions')}
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          {t(
            'বিনামূল্যে সূত্রের শিট, বিগত বছরের বোর্ড ও ভর্তি প্রশ্ন, সংক্ষিপ্ত সিলেবাস ও সাধারণ জ্ঞান সংগ্রহ করুন।',
            'Download formula sheets, past board & university questions, short syllabi, and current affairs digests at zero cost.',
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
        {categories.map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setActiveCategory(cat.key)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === cat.key
                ? 'bg-white text-[#0F275C] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'BN' ? cat.bn : cat.en}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                  <Gift className="w-3.5 h-3.5" />
                  <span>{item.category}</span>
                </span>
                <span className="tabular-nums">
                  {item.format} · {item.size}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold text-[#0F275C]">{item.title}</h2>
              <p className="text-sm text-slate-600">{item.summary}</p>

              <ul className="space-y-1.5 pt-1 text-xs text-slate-600">
                {item.contentPreview.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <span className="text-xs text-slate-500 tabular-nums">
                {item.downloads.toLocaleString()} {t('ডাউনলোড', 'downloads')} · {item.classLabel}
              </span>
              <button
                type="button"
                onClick={() => handleDownload(item)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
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
        ))}
      </div>
    </main>
  );
};
