import React, { useMemo, useState } from 'react';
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
} from 'lucide-react';
import { CircularItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface JobCircularsViewProps {
  circulars: CircularItem[];
  onAddCircular: (newCircular: CircularItem) => void;
  onOpenCircular: (circular: CircularItem) => void;
  initialSearch?: string;
}

export const JobCircularsView: React.FC<JobCircularsViewProps> = ({
  circulars,
  onAddCircular,
  onOpenCircular,
  initialSearch = '',
}) => {
  const { t } = useLanguage();
  const [kindFilter, setKindFilter] = useState<'all' | 'job' | 'admission'>('all');
  const [query, setQuery] = useState(initialSearch);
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

  const filtered = useMemo(() => {
    return circulars.filter((item) => {
      const matchesKind = kindFilter === 'all' || item.kind === kindFilter;
      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesKind && matchesSearch;
    });
  }, [circulars, kindFilter, query]);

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
      summary: summary.trim() || 'Official recruitment and application instructions posted on Expose.',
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
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-[#2540C8] uppercase tracking-wider">
            {t('ক্যারিয়ার ও ভর্তি বোর্ড', 'Career & Admission Board')}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F275C] mt-1">
            {t('চাকরির ও ভর্তি বিজ্ঞপ্তি', 'Job Circulars & Admission Notices')}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t(
              'সরকারি, ব্যাংক, মন্ত্রণালয় ও বিশ্ববিদ্যালয় ভর্তির বিজ্ঞপ্তি দেখুন — অথবা সরাসরি নতুন চাকরির বিজ্ঞপ্তি পোস্ট করুন।',
              'Browse verified government, bank, ministry, and university admission circulars — or publish a new job circular directly to your board.',
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t('নতুন বিজ্ঞপ্তি পোস্ট করুন', 'Post a Job Circular')}</span>
        </button>
      </div>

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

      {/* Search & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
          {[
            { id: 'all' as const, label: t('সকল বিজ্ঞপ্তি', 'All Circulars') },
            { id: 'job' as const, label: t('চাকরির বিজ্ঞপ্তি', 'Job Circulars') },
            { id: 'admission' as const, label: t('ভর্তি বিজ্ঞপ্তি', 'Admission Notices') },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKindFilter(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                kindFilter === tab.id
                  ? 'bg-white text-[#0F275C] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('ব্যাংক, বিসিএস, মন্ত্রণালয় খুঁজুন...', 'Search bank, BCS, ministry, DU...')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
          />
        </div>
      </div>

      {/* Circulars List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-6 hover:shadow-md transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-[#2540C8] flex items-center gap-1.5">
                  {item.kind === 'job' ? (
                    <Briefcase className="w-3.5 h-3.5" />
                  ) : (
                    <GraduationCap className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {item.kind === 'job'
                      ? t('চাকরির বিজ্ঞপ্তি', 'Job Circular')
                      : t('ভর্তি বিজ্ঞপ্তি', 'Admission')}{' '}
                    · {item.category}
                  </span>
                </span>
                <span className="tabular-nums">
                  {t('প্রকাশ:', 'Posted')} {item.date}
                </span>
              </div>

              <h2 className="font-display text-lg font-bold text-[#0F275C]">
                {item.title}
              </h2>
              <p className="text-sm font-medium text-slate-700">{item.organization}</p>
              <p className="text-sm text-slate-600 line-clamp-2">{item.summary}</p>
            </div>

            <div className="space-y-4 pt-3 border-t border-slate-100">
              <div className="grid grid-cols-3 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate tabular-nums">{item.vacancies}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate tabular-nums">
                    {t('শেষ:', 'Due')} {item.deadline}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCircular(item)}
                  className="px-4 py-2 rounded-lg bg-[#EEF5FF] hover:bg-[#DBEAFE] text-[#2540C8] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t('বিস্তারিত দেখুন', 'View Full Circular')}
                </button>
                <a
                  href={item.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#2540C8]"
                >
                  <span>{t('অফিশিয়াল পোর্টাল', 'Official Portal')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Post Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0F275C]">
                  {t('নতুন চাকরি বা ভর্তি বিজ্ঞপ্তি পোস্ট করুন', 'Post a New Job or Admission Circular')}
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
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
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
                    placeholder="e.g. Bank Job, Govt & BCS, Private"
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
                  className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  {t('বাতিল', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-sm font-semibold cursor-pointer"
                >
                  {t('বিজ্ঞপ্তি প্রকাশ করুন', 'Publish Job Circular')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
