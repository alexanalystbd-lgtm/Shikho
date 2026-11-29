import React, { useMemo, useState } from 'react';
import {
  Download,
  Copy,
  Check,
  Code2,
  Layers,
  Info,
  CheckSquare,
} from 'lucide-react';
import { getElementorTemplatePacks, ElementorTemplatePack } from '../utils/elementorTemplates';
import { useLanguage } from '../i18n/LanguageContext';

export const ElementorExportView: React.FC = () => {
  const { t } = useLanguage();
  const packs = useMemo(() => getElementorTemplatePacks(), []);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const downloadJson = (pack: ElementorTemplatePack) => {
    const blob = new Blob([JSON.stringify(pack.json, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = pack.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyJson = async (pack: ElementorTemplatePack) => {
    await navigator.clipboard.writeText(JSON.stringify(pack.json, null, 2));
    setCopiedId(pack.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-2.5">
          <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#2540C8] uppercase tracking-wider">
            {t('ওয়ার্ডপ্রেস · এলিমেন্টর প্রো · UAE', 'WordPress · Elementor Pro · UAE')}
          </p>
          <h1 className="font-display text-2xl sm:text-[32px] font-extrabold text-[#1E2557]">
            {t(
              'এলিমেন্টর ফ্লেক্সবক্স কন্টেইনার ও UAE টেমপ্লেট এক্সপোর্ট',
              'Elementor Flexbox Container & UAE Template Export',
            )}
          </h1>
          <p className="text-sm text-[#4B526E] max-w-3xl leading-relaxed">
            {t(
              'এক্সপোজ হোমপেজ, UAE হেডার, UAE ফুটার, চাকরির বিজ্ঞপ্তি পেজ এবং যোগাযোগ পেজের জন্য ইমপোর্ট-রেডি এলিমেন্টর JSON টেমপ্লেট ডাউনলোড করুন। সম্পূর্ণ নেটিভ ফ্লেক্সবক্স কন্টেইনার (elType: container) এবং নেটিভ এলিমেন্টর/UAE উইজেট দিয়ে তৈরি।',
              'Download import-ready Elementor JSON templates for the Expose Homepage, UAE Header, UAE Footer, Job Circulars Page, and Contact Page. Built strictly with native Flexbox Containers (elType: container) and native Elementor/UAE widgets — zero HTML widgets, zero Inner Sections, and zero Atomic Editor elements.',
            )}
          </p>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">

      {/* Platform Scope Notice */}
      <div className="p-4 rounded-2xl bg-[#EEF5FF] border border-blue-200 flex items-start gap-3 text-sm text-[#1F243D]">
        <Info className="w-5 h-5 text-[#2540C8] shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">
            {t('কীভাবে আপনার ওয়ার্ডপ্রেস সাইটে ইমপোর্ট করবেন', 'How to import into your WordPress site')}
          </p>
          <p className="text-xs text-slate-700 mt-1 leading-relaxed">
            {t(
              'এই ওয়ার্কস্পেসটি আপনার ওয়ার্ডপ্রেস অ্যাডমিন সার্ভারের বদলে একটি ইন্টারঅ্যাক্টিভ ওয়েব অ্যাপ হিসেবে চলছে, তাই এখান থেকে সরাসরি প্লাগইন বা ডেটাবেস ইনস্টল করা সম্ভব নয়। নিচের প্রতিটি JSON ফাইল ডাউনলোড করে আপনার ওয়ার্ডপ্রেস ড্যাশবোর্ডের Templates → Saved Templates → Import Templates এবং UAE → Header & Footer-এ ইমপোর্ট করুন।',
              'Because this workspace runs as an interactive web app rather than inside your WordPress admin server, plugins and database entries cannot be installed remotely from here. Download each JSON file below and import it directly into Templates → Saved Templates → Import Templates and UAE → Header & Footer in WordPress.',
            )}
          </p>
        </div>
      </div>

      {/* Template Pack Cards */}
      <div className="grid grid-cols-1 gap-5">
        {packs.map((pack) => {
          const isExpanded = expandedId === pack.id;
          return (
            <article
              key={pack.id}
              className="bg-white rounded-2xl border border-[#E2E8F0] p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-[#5A5F76]">
                    <Layers className="w-4 h-4 text-[#2540C8]" />
                    <span className="font-semibold text-[#2540C8] uppercase">
                      {pack.templateType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pack.libraryLocation}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#1F243D]">
                    {pack.title}
                  </h2>
                  <p className="text-sm text-[#5A5F76] max-w-3xl">{pack.description}</p>
                  <p className="text-xs text-[#5A5F76]">
                    {t('ব্যবহৃত উইজেট:', 'Native Widgets:')} {pack.widgetsUsed.join(' · ')}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : pack.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>
                      {isExpanded ? t('JSON লুকান', 'Hide JSON') : t('JSON দেখুন', 'Inspect JSON')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyJson(pack)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 transition-colors cursor-pointer"
                  >
                    {copiedId === pack.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{t('কপি হয়েছে', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t('JSON কপি করুন', 'Copy JSON')}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadJson(pack)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('.json ডাউনলোড', 'Download .json')}</span>
                  </button>
                </div>
              </div>

              {isExpanded && (
                <pre className="p-4 rounded-xl bg-slate-950 text-slate-100 text-xs overflow-x-auto max-h-80">
                  {JSON.stringify(pack.json, null, 2)}
                </pre>
              )}
            </article>
          );
        })}
      </div>

      {/* WordPress Setup Checklist */}
      <section className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <CheckSquare className="w-5 h-5 text-[#2540C8]" />
          <h2 className="font-display text-lg font-bold text-[#1F243D]">
            {t(
              'ওয়ার্ডপ্রেস মেনু, হোমপেজ ও প্লাগইন চেকলিস্ট',
              'WordPress Menu, Homepage & Plugin Checklist',
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-700">
          <div className="space-y-2.5">
            <h3 className="font-display font-bold text-[#1F243D]">
              {t(
                '১. হ্যান্ডনোট, পিডিএফ ও বিজ্ঞপ্তির জন্য প্রয়োজনীয় প্লাগইন',
                '1. Required Plugins for Handnotes, PDFs & Circulars',
              )}
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5 text-[#5A5F76]">
              <li>
                {t(
                  'Elementor ও Elementor Pro (Flexbox Containers চালু এবং Atomic Editor বন্ধ)',
                  'Elementor & Elementor Pro (Flexbox Containers enabled, Atomic Editor disabled)',
                )}
              </li>
              <li>
                {t(
                  'Ultimate Addons for Elementor (UAE) / Elementor Header & Footer Builder',
                  'Ultimate Addons for Elementor (UAE) / Elementor Header & Footer Builder',
                )}
              </li>
              <li>
                {t(
                  'WooCommerce (অথবা Easy Digital Downloads) — পিডিএফ ও হ্যান্ডনোট বিক্রির জন্য Virtual + Downloadable সেট করুন',
                  'WooCommerce (or Easy Digital Downloads) set to Virtual + Downloadable products for selling PDFs & Handnotes',
                )}
              </li>
              <li>
                {t(
                  'Custom Post Type UI (CPT UI) — job_circular পোস্ট টাইপ ও job_category ট্যাক্সোনমি তৈরি করতে',
                  'Custom Post Type UI (CPT UI) to register the job_circular post type and job_category taxonomy',
                )}
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-display font-bold text-[#1F243D]">
              {t(
                '২. মেনু, স্ট্যাটিক হোমপেজ ও UAE লাইব্রেরি সেটআপ',
                '2. Menu, Static Homepage & UAE Library Setup',
              )}
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5 text-[#5A5F76]">
              <li>
                {t(
                  'Appearance → Menus এ "Expose Main Menu" তৈরি করে ৭টি মূল আইটেম যুক্ত করুন: Home, Ebooks, Academic, Admission, Job Circular, Model Test, Free Resources',
                  'Create Menu "Expose Main Menu" under Appearance → Menus with 7 top items: Home, Ebooks, Academic (Class 6–12 + Science/Humanities/Business Studies), Admission, Job Circular (Govt/Private/Remote), Model Test, Free Resources',
                )}
              </li>
              <li>
                {t(
                  'Settings → Reading → A static page সিলেক্ট করে Homepage হিসেবে Home সেট করুন',
                  'Go to Settings → Reading → select A static page → set Homepage to Home',
                )}
              </li>
              <li>
                {t(
                  'UAE Header ও Footer টেমপ্লেট UAE → Header & Footer এ ইমপোর্ট করে Display On: Entire Website সেট করুন',
                  'Import UAE Header & Footer templates into UAE → Header & Footer, save in UAE Library, and set Display On: Entire Website',
                )}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
    </div>
  );
};
