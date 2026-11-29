import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Search,
  Plus,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  X,
  CheckCircle2,
  Bookmark,
  Sparkles,
  Building2,
  Laptop,
  Landmark,
  ArrowRight,
  Clock,
  Globe,
  AlertCircle,
} from 'lucide-react';
import {
  CircularItem,
  getCircularSourceHost,
  getCircularStatus,
  PageId,
  sortCircularsByRecency,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface JobCircularsViewProps {
  circulars: CircularItem[];
  onAddCircular: (newCircular: CircularItem) => void;
  onOpenCircular: (circular: CircularItem) => void;
  initialSearch?: string;
  onNavigate?: (page: PageId) => void;
}

type JobFilterTab =
  | 'all'
  | 'govt'
  | 'bank'
  | 'private'
  | 'remote'
  | 'admission'
  | 'saved';

type CircularStatusFilter = 'open' | 'upcoming' | 'expired';

const SAVED_CIRCULARS_KEY = 'expose_saved_circulars_v1';

export const JobCircularsView: React.FC<JobCircularsViewProps> = ({
  circulars,
  onAddCircular,
  onOpenCircular,
  initialSearch = '',
  onNavigate,
}) => {
  const { t } = useLanguage();

  const deriveInitialTab = (q: string): JobFilterTab => {
    const lower = q.trim().toLowerCase();
    if (lower === 'govt') return 'govt';
    if (lower === 'private') return 'private';
    if (lower === 'remote') return 'remote';
    if (lower === 'admission') return 'admission';
    return 'all';
  };

  const [activeTab, setActiveTab] = useState<JobFilterTab>(() =>
    deriveInitialTab(initialSearch),
  );
  const [statusFilter, setStatusFilter] = useState<CircularStatusFilter>('open');
  const [query, setQuery] = useState(() => {
    const lower = initialSearch.trim().toLowerCase();
    if (['govt', 'private', 'remote', 'admission'].includes(lower)) return '';
    return initialSearch;
  });
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_CIRCULARS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [showPostModal, setShowPostModal] = useState(false);
  const [justPosted, setJustPosted] = useState(false);

  const [kind, setKind] = useState<'job' | 'admission'>('job');
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState('Govt & BCS');
  const [vacancies, setVacancies] = useState('');
  const [deadline, setDeadline] = useState('');
  const [location, setLocation] = useState('Dhaka / Nationwide');
  const [salaryOrSeats, setSalaryOrSeats] = useState('');
  const [qualification, setQualification] = useState('');
  const [summary, setSummary] = useState('');
  const [applyUrl, setApplyUrl] = useState('https://');

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_CIRCULARS_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const stats = useMemo(() => {
    const openCirculars = circulars.filter((c) => getCircularStatus(c) !== 'expired');
    const jobs = openCirculars.filter((c) => c.kind === 'job').length;
    const admissions = openCirculars.filter((c) => c.kind === 'admission').length;
    const expired = circulars.filter((c) => getCircularStatus(c) === 'expired').length;
    return {
      total: openCirculars.length,
      jobs,
      admissions,
      expired,
      saved: savedIds.length,
    };
  }, [circulars, savedIds.length]);

  const filtered = useMemo(() => {
    const matching = circulars.filter((item) => {
      const status = getCircularStatus(item);
      if (statusFilter === 'open' && status === 'expired') return false;
      if (statusFilter === 'upcoming' && status !== 'upcoming') return false;
      if (statusFilter === 'expired' && status !== 'expired') return false;

      const catLower = item.category.toLowerCase();
      const titleLower = item.title.toLowerCase();
      const locLower = item.location.toLowerCase();

      let matchesTab = true;
      if (activeTab === 'govt') {
        matchesTab =
          item.kind === 'job' &&
          (catLower.includes('govt') ||
            catLower.includes('bcs') ||
            catLower.includes('ministry') ||
            catLower.includes('education'));
      } else if (activeTab === 'bank') {
        matchesTab =
          catLower.includes('bank') || titleLower.includes('bank');
      } else if (activeTab === 'private') {
        matchesTab =
          catLower.includes('private') || catLower.includes('ngo');
      } else if (activeTab === 'remote') {
        matchesTab =
          catLower.includes('remote') || locLower.includes('remote');
      } else if (activeTab === 'admission') {
        matchesTab = item.kind === 'admission';
      } else if (activeTab === 'saved') {
        matchesTab = savedIds.includes(item.id);
      }

      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q ||
        titleLower.includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        catLower.includes(q) ||
        locLower.includes(q) ||
        getCircularSourceHost(item.applyUrl).toLowerCase().includes(q);

      return matchesTab && matchesSearch;
    });

    return sortCircularsByRecency(matching);
  }, [circulars, activeTab, statusFilter, query, savedIds]);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;

    const todayStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const formattedDeadline = deadline
      ? new Date(deadline).toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        })
      : 'Open Until Filled';

    const created: CircularItem = {
      id: `user-circ-${Date.now()}`,
      kind,
      title: title.trim(),
      organization: organization.trim(),
      date: todayStr,
      deadline: formattedDeadline,
      vacancies: vacancies.trim() || 'Multiple Posts',
      location: location.trim() || 'Bangladesh',
      salaryOrSeats: salaryOrSeats.trim() || 'As per Govt / Organization Scale',
      qualification: qualification.trim() || 'Relevant Bachelor / HSC Degree',
      category: category.trim(),
      summary:
        summary.trim() ||
        'Official recruitment and application instructions posted on Expose.',
      applyUrl: applyUrl.trim() || 'https://expose-edu.com',
      isUserPosted: true,
    };

    onAddCircular(created);
    setTitle('');
    setOrganization('');
    setVacancies('');
    setDeadline('');
    setSalaryOrSeats('');
    setQualification('');
    setSummary('');
    setApplyUrl('https://');
    setShowPostModal(false);
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 5000);
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Career & Job Circular Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <Sparkles className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('ক্যারিয়ার ও নিয়োগ বোর্ড', 'Verified Career & Circular Board')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t(
                'সর্বশেষ সরকারি, ব্যাংক, প্রাইভেট ও রিমোট চাকরির বিজ্ঞপ্তি',
                'Latest Govt, Bank, Private & Remote Job Circulars',
              )}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-xl leading-relaxed">
              {t(
                'বিসিএস, বাংলাদেশ ব্যাংক, মন্ত্রণালয়, বেসরকারি প্রতিষ্ঠান ও রিমোট চাকরির আপডেটেড বিজ্ঞপ্তি দেখুন — অথবা সরাসরি নতুন নিয়োগ বিজ্ঞপ্তি প্রকাশ করুন।',
                'Browse verified BPSC, bank, ministry, private sector, and remote career openings — save favorites or publish a circular directly to the Expose board.',
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t('নতুন বিজ্ঞপ্তি পোস্ট করুন', 'Post a Job Circular')}</span>
              </button>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('model-test')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#C02080] text-[#2540C8] hover:text-white border border-[#2540C8] hover:border-[#C02080] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t('বিসিএস ও ব্যাংক মডেল টেস্ট', 'BCS & Bank Mock Test')}</span>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  icon: Briefcase,
                  count: stats.jobs,
                  label: t('সক্রিয় চাকরির বিজ্ঞপ্তি', 'Active Job Circulars'),
                  tone: 'bg-[#EFF6FF] text-[#2563EB]',
                },
                {
                  icon: GraduationCap,
                  count: stats.admissions,
                  label: t('ভর্তি বিজ্ঞপ্তি', 'Admission Notices'),
                  tone: 'bg-[#F5F3FF] text-[#7C3AED]',
                },
                {
                  icon: Building2,
                  count: 24,
                  label: t('ভেরিফায়েড প্রতিষ্ঠান', 'Verified Authorities'),
                  tone: 'bg-[#F0FDFA] text-[#0D9488]',
                },
                {
                  icon: Bookmark,
                  count: stats.saved,
                  label: t('সংরক্ষিত বিজ্ঞপ্তি', 'Saved Circulars'),
                  tone: 'bg-[#FDF2F8] text-[#C02080]',
                },
              ].map(({ icon: Icon, count, label, tone }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white/95 border border-[#DCEBFA] p-4 shadow-xs flex items-center gap-3"
                >
                  <span
                    className={`w-10 h-10 rounded-xl ${tone} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-extrabold text-[#1E2557] tabular-nums leading-none">
                      {count}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A5F76] mt-1">
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {justPosted && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              {t(
                'আপনার নতুন বিজ্ঞপ্তি সফলভাবে প্রকাশিত হয়েছে!',
                'Your new circular has been published and saved to the live Expose board.',
              )}
            </span>
          </div>
        )}

        {/* Filter Tabs, Status Switcher & Search Bar */}
        <section className="bg-white rounded-2xl border border-[#E2E8F0] p-3.5 sm:p-4 space-y-3 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all' as const, label: t('সকল বিজ্ঞপ্তি', 'All'), icon: Briefcase },
                { id: 'govt' as const, label: t('সরকারি ও বিসিএস', 'Govt Jobs'), icon: Landmark },
                { id: 'bank' as const, label: t('ব্যাংক জব', 'Bank Jobs'), icon: Building2 },
                { id: 'private' as const, label: t('বেসরকারি', 'Private Jobs'), icon: Users },
                { id: 'remote' as const, label: t('রিমোট চাকরি', 'Remote Jobs'), icon: Laptop },
                { id: 'admission' as const, label: t('ভর্তি', 'Admission'), icon: GraduationCap },
                {
                  id: 'saved' as const,
                  label: t(`সংরক্ষিত (${savedIds.length})`, `Saved (${savedIds.length})`),
                  icon: Bookmark,
                },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === id
                      ? 'bg-[#2540C8] text-white shadow-xs'
                      : 'bg-[#F8FAFC] text-[#4B526E] hover:bg-[#FDF2F8] hover:text-[#C02080]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <label htmlFor="jobs-board-search" className="sr-only">
                {t('চাকরি বা প্রতিষ্ঠানের নাম খুঁজুন', 'Search job circulars')}
              </label>
              <Search className="w-4 h-4 text-[#2540C8] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="jobs-board-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'ব্যাংক, বিসিএস, মন্ত্রণালয় খুঁজুন...',
                  'Search bank, BCS, remote, DU...',
                )}
                className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#1F243D] focus:outline-none focus:ring-2 focus:ring-[#2540C8] focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('সার্চ মুছুন', 'Clear search')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#5A5F76] hover:text-[#C02080] hover:bg-[#FDF2F8] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('বিজ্ঞপ্তির অবস্থা ফিল্টার', 'Circular status filter')}>
              {[
                {
                  id: 'open' as const,
                  label: t(`সক্রিয় ও আসন্ন (${stats.total})`, `Active & Upcoming (${stats.total})`),
                  icon: CheckCircle2,
                },
                {
                  id: 'upcoming' as const,
                  label: t('শুধু আসন্ন', 'Upcoming Only'),
                  icon: Clock,
                },
                {
                  id: 'expired' as const,
                  label: t(`মেয়াদোত্তীর্ণ (${stats.expired})`, `Expired Archive (${stats.expired})`),
                  icon: AlertCircle,
                },
              ].map(({ id, label, icon: StatusIcon }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={statusFilter === id}
                  onClick={() => setStatusFilter(id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === id
                      ? id === 'expired'
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-[#EBF4FD] text-[#2540C8] border-[#2540C8]/30'
                      : 'bg-white text-[#5A5F76] border-[#E2E8F0] hover:text-[#C02080] hover:border-[#C02080]/40 hover:bg-[#FDF2F8]'
                  }`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <p className="text-xs text-[#5A5F76] tabular-nums">
              {t(`${filtered.length}টি বিজ্ঞপ্তি প্রদর্শিত হচ্ছে`, `Showing ${filtered.length} circulars`)}
            </p>
          </div>
        </section>

        {/* Circulars List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center space-y-3">
            <Briefcase className="w-10 h-10 text-[#2540C8] mx-auto" />
            <p className="font-display text-base font-bold text-[#1E2557]">
              {statusFilter === 'expired'
                ? t('কোনো মেয়াদোত্তীর্ণ বিজ্ঞপ্তি নেই', 'No expired circulars in archive')
                : statusFilter === 'upcoming'
                  ? t('এই মুহূর্তে কোনো আসন্ন বিজ্ঞপ্তি নেই', 'No upcoming circulars match this filter')
                  : t(
                      'এই ফিল্টারে কোনো সক্রিয় বিজ্ঞপ্তি পাওয়া যায়নি',
                      'No active circulars matched your selected filter',
                    )}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setStatusFilter('open');
                setQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t('সকল সক্রিয় বিজ্ঞপ্তি দেখুন', 'Show Open Circulars')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => {
              const isSaved = savedIds.includes(item.id);
              const status = getCircularStatus(item);
              const sourceHost = getCircularSourceHost(item.applyUrl);
              const statusLabel =
                status === 'active'
                  ? t('চলমান', 'Active')
                  : status === 'upcoming'
                    ? t('আসন্ন', 'Upcoming')
                    : t('মেয়াদ শেষ', 'Expired');
              const statusTone =
                status === 'active'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : status === 'upcoming'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200';

              return (
                <article
                  key={item.id}
                  className={`bg-white rounded-2xl border p-6 hover:shadow-md transition-all flex flex-col justify-between gap-4 ${
                    status === 'expired'
                      ? 'border-slate-200 opacity-85'
                      : 'border-[#E2E8F0] hover:border-[#2540C8]/35'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF4FD] text-[#2540C8] font-bold">
                          {item.kind === 'job' ? (
                            <Briefcase className="w-3.5 h-3.5" />
                          ) : (
                            <GraduationCap className="w-3.5 h-3.5" />
                          )}
                          <span>{item.category}</span>
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-bold ${statusTone}`}>
                          {status === 'active' && <CheckCircle2 className="w-3 h-3" />}
                          {status === 'upcoming' && <Clock className="w-3 h-3" />}
                          {status === 'expired' && <AlertCircle className="w-3 h-3" />}
                          <span>{statusLabel}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={t('সংরক্ষণ করুন', 'Save circular')}
                          aria-pressed={isSaved}
                          onClick={() => toggleSave(item.id)}
                          className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                            isSaved
                              ? 'bg-[#FDF2F8] border-[#C02080]/40 text-[#C02080]'
                              : 'bg-white border-[#E2E8F0] text-[#5A5F76] hover:text-[#C02080]'
                          }`}
                        >
                          <Bookmark
                            className={`w-3.5 h-3.5 ${isSaved ? 'fill-[#C02080]' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h2 className="font-display text-lg font-bold text-[#1E2557] leading-snug">
                        {item.title}
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm">
                        <span className="font-semibold text-[#4B526E]">
                          {item.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2540C8]">
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span>{t('উৎস:', 'Source:')} {sourceHost}</span>
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#5A5F76] line-clamp-2">{item.summary}</p>

                    <div className="rounded-xl bg-[#F8FAFC] border border-[#ECEEF6] px-3.5 py-2.5 text-xs text-[#4B526E] flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#1E2557]">
                        {item.salaryOrSeats}
                      </span>
                      <span className="text-[#5A5F76] truncate">{item.qualification}</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-3 border-t border-[#ECEEF6]">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#4B526E]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#2540C8] shrink-0" />
                        <span className="truncate tabular-nums">
                          {t('প্রকাশ:', 'Published:')} <strong className="text-[#1E2557]">{item.date}</strong>
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#C02080] shrink-0" />
                        <span className="truncate tabular-nums font-semibold text-[#C02080]">
                          {t('শেষ তারিখ:', 'Deadline:')} {item.deadline}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#5A5F76] shrink-0" />
                        <span className="truncate tabular-nums font-medium">
                          {item.vacancies}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenCircular(item)}
                          className="px-4 py-2 rounded-xl bg-[#EBF4FD] hover:bg-[#C02080] text-[#2540C8] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          {t('বিস্তারিত দেখুন', 'View Full Circular')}
                        </button>
                        <span className="hidden sm:inline-flex items-center gap-1 text-xs text-[#5A5F76]">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate max-w-[130px]">{item.location}</span>
                        </span>
                      </div>
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E2557] hover:text-[#C02080]"
                      >
                        <span>{t('অফিশিয়াল পোর্টাল', 'Official Portal')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Career Prep Cross-Promo Strip */}
        {onNavigate && (
          <section className="rounded-3xl bg-gradient-to-r from-[#10153A] via-[#1E2557] to-[#2540C8] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-bold text-[#F472B6] uppercase tracking-wider">
                {t('চাকরি প্রস্তুতি সাপোর্ট', 'Career Exam Readiness')}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold">
                {t(
                  'বিসিএস ও ব্যাংক প্রিলিমিনারির জন্য গাইড ই-বুক ও অনলাইন টেস্ট',
                  'Prepare Smarter with BCS Guides & Timed Job Mock Tests',
                )}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('ebooks')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-[#1E2557] hover:bg-[#C02080] hover:text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{t('চাকরি প্রস্তুতি ই-বুক', 'Job Prep Ebooks')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('model-test')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                <span>{t('মডেল টেস্ট দিন', 'Take Mock Test')}</span>
              </button>
            </div>
          </section>
        )}

        {/* Post Modal */}
        {showPostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1E2557]">
                    {t(
                      'নতুন চাকরি বা ভর্তি বিজ্ঞপ্তি পোস্ট করুন',
                      'Post a New Job or Admission Circular',
                    )}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {t(
                      'সরাসরি আপনার Expose বোর্ডে নিয়োগ বিজ্ঞপ্তি প্রকাশ করুন',
                      'Publish recruitment updates directly to your Expose Circular Board',
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setShowPostModal(false)}
                  className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handlePublish} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('বিজ্ঞপ্তির ধরন', 'Circular Type')}
                    </label>
                    <select
                      value={kind}
                      onChange={(e) => setKind(e.target.value as 'job' | 'admission')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    >
                      <option value="job">{t('চাকরির বিজ্ঞপ্তি', 'Job Circular')}</option>
                      <option value="admission">{t('ভর্তি বিজ্ঞপ্তি', 'Admission Circular')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('ক্যাটাগরি', 'Category')}
                    </label>
                    <input
                      type="text"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g. Bank Job, Govt & BCS, Private Jobs, Remote Jobs"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('বিজ্ঞপ্তির শিরোনাম *', 'Circular Title *')}
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sonali Bank Senior Officer Circular 2026"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('প্রতিষ্ঠানের নাম *', 'Organization / Authority *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Bankers Selection Committee"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('পদ / আসন সংখ্যা', 'Vacancies / Total Seats')}
                    </label>
                    <input
                      type="text"
                      value={vacancies}
                      onChange={(e) => setVacancies(e.target.value)}
                      placeholder="e.g. 350 Posts"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('আবেদনের শেষ তারিখ', 'Application Deadline')}
                    </label>
                    <input
                      type="date"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('কর্মস্থল / স্থান', 'Location')}
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('বেতন স্কেল / ইউনিট', 'Salary Scale / Units')}
                    </label>
                    <input
                      type="text"
                      value={salaryOrSeats}
                      onChange={(e) => setSalaryOrSeats(e.target.value)}
                      placeholder="e.g. Grade 9 (BDT 22,000)"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('শিক্ষাগত যোগ্যতা', 'Educational Qualification')}
                  </label>
                  <input
                    type="text"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g. 4-Year Honors or Masters in any discipline"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('আবেদনের লিংক', 'Apply URL')}
                  </label>
                  <input
                    type="url"
                    value={applyUrl}
                    onChange={(e) => setApplyUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('সংক্ষিপ্ত বিবরণ ও নির্দেশনা', 'Circular Summary & Instructions')}
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Key highlights, age limit, and exam process..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowPostModal(false)}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 transition-colors cursor-pointer"
                  >
                    {t('বাতিল', 'Cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {t('বিজ্ঞপ্তি প্রকাশ করুন', 'Publish Job Circular')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
