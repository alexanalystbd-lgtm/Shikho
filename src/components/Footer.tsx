import React, { useEffect, useState } from 'react';
import {
  Smartphone,
  Facebook,
  Youtube,
  Send,
  Linkedin,
  Heart,
} from 'lucide-react';
import { CategoryKey, PageId } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

const FOOTER_LOGO_PATH = '/assets/aistudio/logo-footer-dark_b793f36a.png';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenLegal: (topic: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegal,
}) => {
  const { t } = useLanguage();
  const [logoSrc, setLogoSrc] = useState<string>(FOOTER_LOGO_PATH);

  useEffect(() => {
    return () => {
      if (logoSrc.startsWith('blob:')) {
        URL.revokeObjectURL(logoSrc);
      }
    };
  }, [logoSrc]);

  const handleLogoError = async () => {
    if (logoSrc !== FOOTER_LOGO_PATH) return;
    try {
      const res = await fetch(FOOTER_LOGO_PATH);
      const raw = await res.text();
      if (raw.trimStart().startsWith('<svg')) {
        const blob = new Blob([raw], { type: 'image/svg+xml' });
        setLogoSrc(URL.createObjectURL(blob));
      }
    } catch {
      // Keep original path if fetch fails
    }
  };

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F1B4D] text-[#C8D1F0] mt-14 border-t border-[#1E2C6E]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Column 1: Brand & Socials */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => go('home')}
            aria-label={t('হোমপেজে যান', 'Go to Home')}
            className="inline-flex items-center text-left cursor-pointer focus-visible:outline-white"
          >
            <img
              src={logoSrc}
              alt="EduBaz.com — Your Educational Resource Hub"
              onError={handleLogoError}
              className="h-12 sm:h-14 w-auto max-w-[210px] object-contain"
            />
          </button>

          <p className="text-xs text-[#C8D1F0] leading-relaxed max-w-[230px]">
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
                className="w-8 h-8 rounded-full bg-[#182666] border border-[#2A3B88] hover:bg-[#FF4D94] hover:border-[#FF4D94] text-[#E8ECFF] hover:text-white flex items-center justify-center transition-colors shadow-2xs"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t('কুইক লিংকস', 'Quick Links')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#FF4D94] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#C8D1F0]">
            <li>
              <button type="button" onClick={() => go('home')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('হোম', 'Home')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('ebooks')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('ই-বুক', 'Ebooks')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('academic')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('একাডেমিক', 'Academic')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('admission')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('এডমিশন', 'Admission')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Useful Links */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t('প্রয়োজনীয় লিংকস', 'Useful Links')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#FF4D94] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#C8D1F0]">
            <li>
              <button type="button" onClick={() => go('jobs')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('চাকরির বিজ্ঞপ্তি', 'Job Circular')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('model-test')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('মডেল টেস্ট', 'Model Test')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('free-resources')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('ফ্রি রিসোর্স', 'Free Resources')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('elementor-export')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('এলিমেন্টর ও UAE টেমপ্লেট', 'Elementor & UAE Templates')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t('আইনি তথ্য', 'Legal')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#FF4D94] mt-1" />
          </div>
          <ul className="space-y-2 text-xs text-[#C8D1F0]">
            <li>
              <button type="button" onClick={() => onOpenLegal('Privacy Policy')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('প্রাইভেসি পলিসি', 'Privacy Policy')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenLegal('Terms & Conditions')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('শর্তাবলী', 'Terms & Conditions')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenLegal('Refund Policy')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('রিফান্ড পলিসি', 'Refund Policy')}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('contact')} className="hover:text-[#FF4D94] transition-colors cursor-pointer">
                {t('যোগাযোগ করুন', 'Contact Us')}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 5: Download Our App */}
        <div className="space-y-3">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {t('অ্যাপ ডাউনলোড করুন', 'Download Our App')}
            </h3>
            <span className="block w-6 h-0.5 bg-[#FF4D94] mt-1" />
          </div>
          <p className="text-xs text-[#C8D1F0] leading-relaxed">
            {t(
              'আরও ভালো শেখার অভিজ্ঞতার জন্য আমাদের মোবাইল অ্যাপ ব্যবহার করুন।',
              'Get our mobile app for a better learning experience.',
            )}
          </p>
          <button
            type="button"
            onClick={() => onOpenLegal('Expose Mobile App')}
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg border border-[#2A3B88] bg-[#182666] hover:bg-[#FF4D94] hover:border-[#FF4D94] text-white text-xs font-semibold transition-colors shadow-2xs cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-[#38C4FF] group-hover:text-white transition-colors" />
            <span>{t('শীঘ্রই আসছে', 'Coming Soon')}</span>
          </button>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-[#1E2C6E]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#AEB9E3]">
          <span>
            {t(
              '© ২০২৬ EduBaz.com। সর্বস্বত্ব সংরক্ষিত।',
              '© 2026 EduBaz.com. All rights reserved.',
            )}
          </span>
          <span className="inline-flex items-center gap-1">
            {t('বাংলাদেশের শিক্ষার্থীদের জন্য ভালোবাসায় নির্মিত', 'Built with')}{' '}
            <Heart className="w-3.5 h-3.5 text-[#FF4D94] fill-[#FF4D94]" />{' '}
            {t('', 'for Students of Bangladesh')}
          </span>
        </div>
      </div>
    </footer>
  );
};
