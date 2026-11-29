import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Sparkles,
  Clock,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const ContactView: React.FC = () => {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subjectKey, setSubjectKey] = useState('support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const subjectOptions: Record<string, { bn: string; en: string }> = {
    support: {
      bn: 'হ্যান্ডনোট ও পিডিএফ অর্ডার সাপোর্ট',
      en: 'Handnote & PDF Order Support',
    },
    circular: {
      bn: 'চাকরির বিজ্ঞপ্তি জমা দেওয়া',
      en: 'Job Circular Submission',
    },
    notes: {
      bn: 'শ্রেণিভিত্তিক নোট অনুরোধ',
      en: 'Request Class Notes',
    },
    general: {
      bn: 'সাধারণ জিজ্ঞাসা',
      en: 'General Inquiry',
    },
  };

  const faqs = [
    {
      qBn: 'ই-বুক বা হ্যান্ডনোট কেনার পর কীভাবে পিডিএফ পাবো?',
      qEn: 'How do I receive my PDF after purchasing an ebook or handnote?',
      aBn: 'চেকআউট সম্পন্ন হওয়ার সাথে সাথেই আপনি সরাসরি ডাউনলোড লিংক পাবেন এবং আপনার প্রদত্ত ইমেইলেও কপি পাঠানো হবে।',
      aEn: 'You get an instant download link right after checkout, plus an email backup to the address provided during order.',
    },
    {
      qBn: 'কী কী পেমেন্ট মেথড ব্যবহার করা যাবে?',
      qEn: 'Which payment methods are accepted on Expose?',
      aBn: 'বিকাশ (bKash), নগদ (Nagad), রকেট এবং যেকোনো ভিসা/মাস্টারকার্ডের মাধ্যমে পেমেন্ট করা যায়।',
      aEn: 'We accept bKash, Nagad, Rocket, and Visa/Mastercard for instant digital checkout.',
    },
    {
      qBn: 'আমাদের প্রতিষ্ঠানের চাকরির বিজ্ঞপ্তি কি এখানে পোস্ট করা যাবে?',
      qEn: 'Can an organization post a job or admission circular on Expose?',
      aBn: 'হ্যাঁ! চাকরির বিজ্ঞপ্তি পেজের "নতুন বিজ্ঞপ্তি পোস্ট করুন" বাটনে ক্লিক করে সরাসরি বিজ্ঞপ্তি প্রকাশ করতে পারেন অথবা ফর্মের মাধ্যমে পাঠাতে পারেন।',
      aEn: 'Yes! Use the "Post a Job Circular" button on the Job Circular page to publish directly or contact our editorial team for verification.',
    },
    {
      qBn: 'রিফান্ড বা ভুল ফাইল সংক্রান্ত সহায়তা কীভাবে নেবো?',
      qEn: 'What if I experience an issue with a file or need a refund?',
      aBn: 'সকাল ৯টা থেকে রাত ৯টার মধ্যে আমাদের হেল্পলাইনে যোগাযোগ করুন অথবা অর্ডার আইডিসহ নিচের ফর্মে বার্তা পাঠান — ২৪ ঘণ্টার মধ্যে সমাধান পাবেন।',
      aEn: 'Message us via this form with your order ID or reach our helpline between 9 AM and 9 PM for a 24-hour resolution.',
    },
  ];

  const selectedSubject = t(
    subjectOptions[subjectKey].bn,
    subjectOptions[subjectKey].en,
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Sky-Blue Support Center Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <Sparkles className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('এক্সপোজ হেল্প সেন্টার ও যোগাযোগ', 'Expose Help Center & Contact')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15]">
              {t('যেকোনো প্রশ্ন বা সহায়তার জন্য আমরা পাশে আছি', 'We Are Here to Help Students & Educators')}
            </h1>

            <p className="text-sm text-[#4B526E] leading-relaxed">
              {t(
                'ক্লাসের হ্যান্ডনোট, পিডিএফ ডাউনলোড লিংক, পেমেন্ট বা চাকরির বিজ্ঞপ্তি প্রকাশ সংক্রান্ত যেকোনো সহায়তার জন্য সরাসরি বার্তা পাঠান।',
                'Reach out for instant support with handnote downloads, checkout questions, class note requests, or circular submissions.',
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-white/95 border border-[#DCEBFA] px-5 py-4 shadow-sm flex items-center gap-3.5 shrink-0">
            <span className="w-11 h-11 rounded-xl bg-[#EBF4FD] text-[#2540C8] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-[#2540C8] uppercase tracking-wider">
                {t('গড় উত্তর দেওয়ার সময়', 'Average Response Time')}
              </p>
              <p className="font-display text-base font-extrabold text-[#1E2557]">
                {t('২ ঘণ্টার মধ্যে (৯টা–৯টা)', 'Under 2 Hours (9 AM – 9 PM)')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* Support Info + Contact Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Support Info Column */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#1E2557]">
              {t('সরাসরি যোগাযোগের মাধ্যম', 'Direct Support Channels')}
            </h2>

            {[
              {
                icon: Mail,
                title: t('শিক্ষার্থী ও পিডিএফ হেল্পডেস্ক', 'Student & PDF Helpdesk'),
                value: 'support@expose-edu.com',
                tone: 'bg-[#EFF6FF] text-[#2563EB]',
              },
              {
                icon: Phone,
                title: t('ফোন ও হোয়াটসঅ্যাপ সাপোর্ট', 'Phone & WhatsApp Support'),
                value: t(
                  '+৮৮০ ১৭০০-০০০৮৬৬ (সকাল ৯টা – রাত ৯টা)',
                  '+880 1700-000866 (9 AM – 9 PM)',
                ),
                tone: 'bg-[#FDF2F8] text-[#C02080]',
              },
              {
                icon: MapPin,
                title: t('সম্পাদকীয় কার্যালয়', 'Editorial Office'),
                value: t(
                  'মিরপুর রোড, ধানমন্ডি, ঢাকা-১২০৫',
                  'Mirpur Road, Dhanmondi, Dhaka-1205',
                ),
                tone: 'bg-[#F0FDF4] text-[#16A34A]',
              },
            ].map(({ icon: Icon, title, value, tone }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-5 flex items-start gap-4 hover:shadow-sm transition-shadow"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${tone} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5A5F76]">{title}</p>
                  <p className="text-sm font-bold text-[#1E2557] mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#1E2557]">
                  {t('বার্তা গৃহীত হয়েছে', 'Message Received')}
                </h2>
                <p className="text-sm text-[#5A5F76] max-w-md mx-auto">
                  {t(
                    `ধন্যবাদ, ${name}। "${selectedSubject}" বিষয়ে আপনার বার্তা আমাদের সাপোর্ট টিম পেয়েছে এবং শীঘ্রই ${email} ঠিকানায় উত্তর পাঠানো হবে।`,
                    `Thank you, ${name}. Our support team has received your inquiry regarding "${selectedSubject}" and will reply to ${email} shortly.`,
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t('আরেকটি বার্তা পাঠান', 'Send Another Message')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#1E2557]">
                  {t('আমাদের বার্তা পাঠান', 'Send Us a Message')}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('পূর্ণ নাম *', 'Full Name *')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('আপনার পূর্ণ নাম', 'Your full name')}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('ইমেইল ঠিকানা *', 'Email Address *')}
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('ফোন নম্বর', 'Phone Number')}
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {t('বিষয়', 'Subject')}
                    </label>
                    <select
                      value={subjectKey}
                      onChange={(e) => setSubjectKey(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                    >
                      {Object.entries(subjectOptions).map(([key, label]) => (
                        <option key={key} value={key}>
                          {t(label.bn, label.en)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t('বার্তা *', 'Message *')}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('আপনার বার্তা লিখুন...', 'Write your message here...')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{t('বার্তা পাঠান', 'Send Message')}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <section className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#FDF2F8] text-[#C02080] flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#1E2557]">
                {t('সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)', 'Frequently Asked Questions')}
              </h2>
              <p className="text-xs text-[#5A5F76]">
                {t(
                  'পিডিএফ ডাউনলোড, পেমেন্ট ও বিজ্ঞপ্তি প্রকাশ সংক্রান্ত সাধারণ প্রশ্নের উত্তর',
                  'Quick answers about PDF downloads, bKash/Nagad payments, and circulars',
                )}
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#ECEEF6] border border-[#E2E8F0] rounded-2xl overflow-hidden">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.qEn} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FDF2F8] transition-colors cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#1E2557]">
                      {lang === 'BN' ? faq.qBn : faq.qEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#2540C8] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#4B526E] leading-relaxed">
                      {lang === 'BN' ? faq.aBn : faq.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
