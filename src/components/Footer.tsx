import React from 'react';
import {
  GraduationCap,
  Smartphone,
  Facebook,
  Youtube,
  Send,
  Linkedin,
  Heart,
} from 'lucide-react';
import { CategoryKey, PageId } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenLegal: (topic: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCategory,
  onOpenLegal,
}) => {
  const { t } = useLanguage();

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#EAEFF7] text-[#4B526E] mt-14 border-t border-[#DCE4F0]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Column 1: Brand & Socials */}
        <div className="space-y-3.5">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-10 h-10 rounded-lg bg-[#233488] text-white flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </span>
            <div>
              <span className="font-display text-2xl font-extrabold text-[#233488] tracking-tight block leading-none">
                Expose
              </span>
              <span className="text-[10px] text-[#C02080] tracking-wide">
                {t('আজই শিখুন। আগামী গড়ুন।', 'Learn Today. Achieve Tomorrow.')}
              </span>
            </div>
          </button>

          <p className="text-xs text-[#4B526E] leading-relaxed max-w-[230px]">
            {t(
              'শিক্ষা, ভর্তি এবং ক্যারিয়ার প্রস্তুতির জন্য আপনার বিশ্বস্ত প্ল্যাটফর্ম।',
              'Your trusted platform for education, admission and career preparation.',
            )}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            {[
              { icon: Facebook, label: 'Facebook' },
              { icon: Youtube, label: 'YouTube' },
              { icon: Send, label: 'Telegram' },
              { icon: Linkedin, label: 'LinkedIn' },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  go('contact');
                }}
                aria-label={label}
                className="w-8 h-8 rounded-full bg-white border border-[#DCE4F0] hover:bg-[#C02080] hover:border-[#C02080] text-[#2540C8] hover:text-white flex items-center justify-center transition-colors shadow-2xs"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-[#1E2557]">
              {t('কুইক লিংকস', 'Quick Links')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#C02080] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#4B526E]">
            <li>
              <button type="button" onClick={() => go('home')} className="hover:text-[#C02080] cursor-pointer">
                {t('হোম', 'Home')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('ebooks')} className="hover:text-[#C02080] cursor-pointer">
                {t('ই-বুক', 'Ebooks')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('academic')} className="hover:text-[#C02080] cursor-pointer">
                {t('একাডেমিক', 'Academic')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('admission')} className="hover:text-[#C02080] cursor-pointer">
                {t('এডমিশন', 'Admission')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Useful Links */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-[#1E2557]">
              {t('প্রয়োজনীয় লিংকস', 'Useful Links')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#C02080] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#4B526E]">
            <li>
              <button type="button" onClick={() => go('jobs')} className="hover:text-[#C02080] cursor-pointer">
                {t('চাকরির বিজ্ঞপ্তি', 'Job Circular')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('model-test')} className="hover:text-[#C02080] cursor-pointer">
                {t('মডেল টেস্ট', 'Model Test')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('free-resources')} className="hover:text-[#C02080] cursor-pointer">
                {t('ফ্রি রিসোর্স', 'Free Resources')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('elementor-export')} className="hover:text-[#C02080] cursor-pointer">
                {t('এলিমেন্টর ও UAE টেমপ্লেট', 'Elementor & UAE Templates')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-[#1E2557]">
              {t('আইনি তথ্য', 'Legal')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#C02080] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#4B526E]">
            <li>
              <button type="button" onClick={() => onOpenLegal('Privacy Policy')} className="hover:text-[#C02080] cursor-pointer">
                {t('প্রাইভেসি পলিসি', 'Privacy Policy')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenLegal('Terms & Conditions')} className="hover:text-[#C02080] cursor-pointer">
                {t('শর্তাবলী', 'Terms & Conditions')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenLegal('Refund Policy')} className="hover:text-[#C02080] cursor-pointer">
                {t('রিফান্ড পলিসি', 'Refund Policy')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('contact')} className="hover:text-[#C02080] cursor-pointer">
                {t('যোগাযোগ করুন', 'Contact Us')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 5: Download Our App */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-[#1E2557]">
              {t('অ্যাপ ডাউনলোড করুন', 'Download Our App')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#C02080] mt-1" />
          </div>
          <p className="text-xs text-[#4B526E] leading-relaxed">
            {t(
              'আরও ভালো শেখার অভিজ্ঞতার জন্য Expose অ্যাপ ব্যবহার করুন।',
              'Get Expose App for better learning experience.',
            )}
          </p>
          <button
            type="button"
            onClick={() => onOpenLegal('Expose Mobile App')}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-[#DCE4F0] bg-white hover:bg-[#C02080] hover:border-[#C02080] text-[#1E2557] hover:text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#C02080] group-hover:text-white transition-colors" />
            <span>{t('শীঘ্রই আসছে', 'Coming Soon')}</span>
          </button>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-[#D6DFEC]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#4B526E]">
          <span>
            {t(
              '© ২০২৬ Expose। সর্বস্বত্ব সংরক্ষিত।',
              '© 2026 Expose. All rights reserved.',
            )}
          </span>
          <span className="inline-flex items-center gap-1">
            {t('বাংলাদেশের শিক্ষার্থীদের জন্য ভালোবাসায় নির্মিত', 'Built with')}{' '}
            <Heart className="w-3.5 h-3.5 text-[#C02080] fill-[#C02080]" />{' '}
            {t('', 'for Students of Bangladesh')}
          </span>
        </div>
      </div>
    </footer>
  );
};
