import React, { useState } from 'react';
import {
  X,
  Zap,
  FileText,
  BookOpen,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  Check,
  User,
  ShieldCheck,
} from 'lucide-react';
import {
  CircularItem,
  ProductItem,
  getCircularSourceHost,
  getCircularStatus,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onBuyNow: (product: ProductItem) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onBuyNow,
}) => {
  const { t } = useLanguage();
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-[#2540C8] uppercase tracking-wider">
            {product.type} · {product.classLabel}
          </span>
          <button
            type="button"
            aria-label={t('প্রিভিউ বন্ধ করুন', 'Close preview')}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-5 bg-[#F4F5FA] rounded-xl p-4 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="max-h-64 w-auto object-contain rounded-md shadow-sm"
            />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#1F243D]">
                {product.title}
              </h2>
              <p className="text-xs text-[#5A5F76] mt-1">
                {t('লেখক:', 'By')} {product.author}
              </p>
            </div>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-2xl font-extrabold text-[#2540C8]">
                ৳{product.price}
              </span>
              <span className="text-sm text-slate-400 line-through">
                ৳{product.originalPrice}
              </span>
            </div>

            <p className="text-sm text-[#5A5F76] leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#2540C8]" />
                {product.pages} {t('পৃষ্ঠা', 'Pages')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#2540C8]" />
                PDF ({product.fileSize})
              </span>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100">
              <p className="text-xs font-bold text-[#1F243D]">
                {t('অন্তর্ভুক্ত অধ্যায়সমূহ', 'Included Chapters')}
              </p>
              <ul className="space-y-1.5 text-xs text-[#5A5F76]">
                {product.chapters.map((ch) => (
                  <li key={ch} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onBuyNow(product);
                  onClose();
                }}
                className="w-full py-3 px-5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>
                  {t(`এখনই কিনুন — ৳${product.price}`, `Buy Now — ৳${product.price}`)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CircularModalProps {
  circular: CircularItem | null;
  onClose: () => void;
}

export const CircularModal: React.FC<CircularModalProps> = ({ circular, onClose }) => {
  const { t } = useLanguage();
  if (!circular) return null;

  const status = getCircularStatus(circular);
  const sourceHost = getCircularSourceHost(circular.applyUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-[#2540C8] uppercase tracking-wider">
              {circular.kind === 'job'
                ? t('চাকরির বিজ্ঞপ্তি', 'Job Circular')
                : t('ভর্তি বিজ্ঞপ্তি', 'Admission Circular')}{' '}
              · {circular.category}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                status === 'expired'
                  ? 'bg-slate-100 text-slate-700 border-slate-300'
                  : status === 'upcoming'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {status === 'expired'
                ? t('মেয়াদোত্তীর্ণ', 'Expired')
                : status === 'upcoming'
                  ? t('আসন্ন', 'Upcoming')
                  : t('চলমান', 'Active')}
            </span>
          </div>
          <button
            type="button"
            aria-label={t('বিজ্ঞপ্তি বন্ধ করুন', 'Close circular')}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1F243D]">
              {circular.title}
            </h2>
            <p className="text-sm font-medium text-slate-700 mt-1">
              {t('উৎস:', 'Source:')} {circular.organization} ({sourceHost})
            </p>
            <p className="text-xs text-[#5A5F76] mt-1 tabular-nums">
              {t('প্রকাশের তারিখ:', 'Published:')} {circular.date}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F8FAFC] rounded-xl p-4 text-xs">
            <div className="space-y-0.5">
              <p className="text-[#5A5F76] flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>{t('পদ / আসন সংখ্যা', 'Vacancies / Seats')}</span>
              </p>
              <p className="font-bold text-[#1F243D] tabular-nums">{circular.vacancies}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[#5A5F76] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{t('আবেদনের শেষ তারিখ', 'Deadline')}</span>
              </p>
              <p className="font-bold text-rose-600 tabular-nums">{circular.deadline}</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[#5A5F76] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{t('অবস্থান', 'Location')}</span>
              </p>
              <p className="font-bold text-[#1F243D]">{circular.location}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-slate-700">
            <div>
              <p className="text-xs font-semibold text-[#5A5F76] uppercase">
                {t('বেতন / অনুষদ', 'Salary / Faculties')}
              </p>
              <p className="mt-0.5 font-medium">{circular.salaryOrSeats}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#5A5F76] uppercase">
                {t('শিক্ষাগত যোগ্যতা', 'Eligibility & Qualification')}
              </p>
              <p className="mt-0.5">{circular.qualification}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#5A5F76] uppercase">
                {t('বিজ্ঞপ্তির সারসংক্ষেপ', 'Notice Summary')}
              </p>
              <p className="mt-0.5 leading-relaxed">{circular.summary}</p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 transition-colors cursor-pointer"
            >
              {t('বন্ধ করুন', 'Close')}
            </button>
            <a
              href={circular.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors"
            >
              <span>{t('অফিসিয়াল পোর্টালে আবেদন করুন', 'Apply on Official Portal')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  userEmail: string | null;
  onLogin: (email: string) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  userEmail,
  onLogin,
  onLogout,
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin(email.trim());
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#2540C8]" />
            <h2 className="font-display text-base font-bold text-[#1F243D]">
              {userEmail
                ? t('শিক্ষার্থী অ্যাকাউন্ট', 'Student Account')
                : mode === 'login'
                  ? t('এক্সপোজ অ্যাকাউন্টে লগইন', 'Login to Expose')
                  : t('নতুন এক্সপোজ অ্যাকাউন্ট খুলুন', 'Create Expose Account')}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t('লগইন মোডাল বন্ধ করুন', 'Close login modal')}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {userEmail ? (
            <div className="space-y-4 text-center">
              <p className="text-sm text-slate-700">
                {t('সাইন ইন করা হয়েছে:', 'Signed in as')} <strong>{userEmail}</strong>
              </p>
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-rose-600 hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 transition-colors cursor-pointer"
              >
                {t('লগ আউট', 'Sign Out')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#ECEEF6] rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`py-2 rounded-lg transition-colors cursor-pointer ${
                    mode === 'login' ? 'bg-white text-[#1F243D] shadow-xs' : 'text-[#5A5F76] hover:text-[#C02080]'
                  }`}
                >
                  {t('লগ ইন', 'Login')}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className={`py-2 rounded-lg transition-colors cursor-pointer ${
                    mode === 'signup' ? 'bg-white text-[#1F243D] shadow-xs' : 'text-[#5A5F76] hover:text-[#C02080]'
                  }`}
                >
                  {t('সাইন আপ', 'Sign Up')}
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t('ইমেইল ঠিকানা', 'Email Address')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t('পাসওয়ার্ড', 'Password')}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {mode === 'login'
                  ? t('লগ ইন করুন', 'Login')
                  : t('অ্যাকাউন্ট তৈরি করুন', 'Create Account')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  topic: string | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ topic, onClose }) => {
  const { t } = useLanguage();
  if (!topic) return null;

  const details: Record<string, { titleBn: string; titleEn: string; bodyBn: string; bodyEn: string }> = {
    'Privacy Policy': {
      titleBn: 'গোপনীয়তা নীতি',
      titleEn: 'Privacy Policy',
      bodyBn:
        'কেনা হ্যান্ডনোট, পিডিএফ ই-বুক এবং বিজ্ঞপ্তির নোটিফিকেশন পৌঁছে দেওয়ার জন্য শুধুমাত্র প্রয়োজনীয় নাম, ইমেইল ও অর্ডার তথ্য সংরক্ষণ করা হয়। আমরা কোনো শিক্ষার্থীর তথ্য তৃতীয় পক্ষের কাছে বিক্রি করি না।',
      bodyEn:
        'Expose only collects student name, email, and order details required to deliver purchased handnotes, PDF ebooks, and circular notifications. We never sell student information.',
    },
    'Terms & Conditions': {
      titleBn: 'শর্তাবলী',
      titleEn: 'Terms & Conditions',
      bodyBn:
        'এক্সপোজ থেকে কেনা সকল ডিজিটাল হ্যান্ডনোট ও পিডিএফ ই-বুক শুধুমাত্র ব্যক্তিগত পড়াশোনা ও পরীক্ষার প্রস্তুতির জন্য লাইসেন্সকৃত।',
      bodyEn:
        'All digital handnotes and PDF ebooks purchased on Expose are licensed for personal academic and exam preparation use only.',
    },
    'Refund Policy': {
      titleBn: 'রিফান্ড নীতি',
      titleEn: 'Refund Policy',
      bodyBn:
        'কোনো পিডিএফ ফাইল ডাউনলোড না হলে বা ক্ষতিগ্রস্ত থাকলে ৭ দিনের মধ্যে support@expose-edu.com এ যোগাযোগ করলে তাৎক্ষণিক পরিবর্তন অথবা সম্পূর্ণ রিফান্ড পাবেন।',
      bodyEn:
        'If a PDF file fails to download or is corrupted, contact support@expose-edu.com within 7 days for an immediate replacement or full refund.',
    },
    'Expose Mobile App': {
      titleBn: 'এক্সপোজ মোবাইল অ্যাপ',
      titleEn: 'Expose Mobile App',
      bodyBn:
        'অফলাইনে হ্যান্ডনোট পড়া এবং তাৎক্ষণিক চাকরির বিজ্ঞপ্তি নোটিফিকেশন পাওয়ার জন্য এক্সপোজ অ্যান্ড্রয়েড ও আইওএস অ্যাপ শীঘ্রই আসছে।',
      bodyEn:
        'The Expose Android & iOS companion app for offline handnote reading and instant job circular push alerts is launching soon.',
    },
  };

  const entry = details[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#2540C8]" />
            <h2 className="font-display text-base font-bold text-[#1F243D]">
              {entry ? t(entry.titleBn, entry.titleEn) : topic}
            </h2>
          </div>
          <button
            type="button"
            aria-label={t('বন্ধ করুন', 'Close')}
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-[#FDF2F8] hover:text-[#C02080] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-[#5A5F76] leading-relaxed">
            {entry
              ? t(entry.bodyBn, entry.bodyEn)
              : t('এক্সপোজ এডুকেশনাল প্ল্যাটফর্ম ডকুমেন্টেশন।', 'Expose Educational Platform documentation.')}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {t('বন্ধ করুন', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
