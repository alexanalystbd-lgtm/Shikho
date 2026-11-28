import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const ContactView: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subjectKey, setSubjectKey] = useState('support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Support Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#2540C8] uppercase tracking-wider">
              {t('যোগাযোগ করুন', 'Get in Touch')}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F243D] mt-1">
              {t('এক্সপোজ সাপোর্টে যোগাযোগ করুন', 'Contact Expose Support')}
            </h1>
            <p className="text-sm text-[#5A5F76] mt-2 leading-relaxed">
              {t(
                'ক্লাসের হ্যান্ডনোট, পিডিএফ ডাউনলোড লিংক বা চাকরির বিজ্ঞপ্তি প্রকাশ সংক্রান্ত যেকোনো প্রশ্ন থাকলে নিচের ফর্মের মাধ্যমে আমাদের বার্তা পাঠান।',
                'Have a question about class handnotes, PDF download links, or posting a job circular? Send us a message using the contact form.',
              )}
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Mail,
                title: t('শিক্ষার্থী ও পিডিএফ হেল্পডেস্ক', 'Student & PDF Helpdesk'),
                value: 'support@expose-edu.com',
              },
              {
                icon: Phone,
                title: t('ফোন ও হোয়াটসঅ্যাপ সাপোর্ট', 'Phone & WhatsApp Support'),
                value: t(
                  '+৮৮০ ১৭০০-০০০৮৬৬ (সকাল ৯টা – রাত ৯টা)',
                  '+880 1700-000866 (9 AM – 9 PM)',
                ),
              },
              {
                icon: MapPin,
                title: t('সম্পাদকীয় কার্যালয়', 'Editorial Office'),
                value: t(
                  'মিরপুর রোড, ধানমন্ডি, ঢাকা-১২০৫',
                  'Mirpur Road, Dhanmondi, Dhaka-1205',
                ),
              },
            ].map(({ icon: Icon, title, value }) => (
              <div
                key={title}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-4 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF5FF] text-[#2540C8] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5A5F76]">{title}</p>
                  <p className="text-sm font-bold text-[#1F243D] mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#1F243D]">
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
                className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-xs font-semibold cursor-pointer"
              >
                {t('আরেকটি বার্তা পাঠান', 'Send Another Message')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#1F243D]">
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t('বার্তা পাঠান', 'Send Message')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
};
