import React, { createContext, useContext, useEffect, useState } from 'react';

export type LangCode = 'BN' | 'EN';

interface LanguageContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: (bn: string, en: string) => string;
}

const LANG_STORAGE_KEY = 'expose_lang_v1';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'BN',
  setLang: () => {},
  t: (bn) => bn,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'BN' || saved === 'EN') return saved;
    } catch {
      // ignore storage errors
    }
    return 'BN';
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'BN' ? 'bn' : 'en';
  }, [lang]);

  const setLang = (next: LangCode) => setLangState(next);
  const t = (bn: string, en: string) => (lang === 'BN' ? bn : en);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

export const MENU_LABEL_BN: Record<string, string> = {
  Home: 'হোম',
  Ebooks: 'ই-বুক',
  Academic: 'একাডেমিক',
  Admission: 'এডমিশন',
  'Job Circular': 'চাকরির বিজ্ঞপ্তি',
  'Model Test': 'মডেল টেস্ট',
  'Free Resources': 'ফ্রি রিসোর্স',
  'Academic Ebooks': 'একাডেমিক ই-বুক',
  'Notes Bundles & Combo Packs': 'নোটস বান্ডিল ও কম্বো',
  'Primary & Secondary Ebooks': 'প্রাথমিক ও মাধ্যমিক ই-বুক',
  'SSC & HSC Preparation': 'এসএসসি ও এইচএসসি প্রস্তুতি',
  'University Admission': 'বিশ্ববিদ্যালয় ভর্তি',
  'BCS Preparation': 'বিসিএস প্রস্তুতি',
  'Bank Job Preparation': 'ব্যাংক জব প্রস্তুতি',
  'Government Job Preparation': 'সরকারি চাকরির প্রস্তুতি',
  'Private Job Preparation': 'বেসরকারি চাকরির প্রস্তুতি',
  'English Learning': 'ইংরেজি শিক্ষা',
  'General Knowledge': 'সাধারণ জ্ঞান',
  'Primary (Class 1–5)': 'প্রাথমিক (১ম–৫ম শ্রেণি)',
  'Secondary (Class 6–10)': 'মাধ্যমিক (৬ষ্ঠ–১০ম শ্রেণি)',
  'College (Class 11–12)': 'কলেজ (১১শ–১২শ শ্রেণি)',
  'Class 1': '১ম শ্রেণি',
  'Class 2': '২য় শ্রেণি',
  'Class 3': '৩য় শ্রেণি',
  'Class 4': '৪র্থ শ্রেণি',
  'Class 5': '৫ম শ্রেণি',
  'Class 6': '৬ষ্ঠ শ্রেণি',
  'Class 7': '৭ম শ্রেণি',
  'Class 8': '৮ম শ্রেণি',
  'Class 9': '৯ম শ্রেণি',
  'Class 10': '১০ম শ্রেণি',
  'Class 11': '১১শ শ্রেণি',
  'Class 12': '১২শ শ্রেণি',
  Science: 'বিজ্ঞান',
  Humanities: 'মানবিক',
  'Business Studies': 'ব্যবসায় শিক্ষা',
  'SSC Resources': 'এসএসসি রিসোর্স',
  'HSC Resources': 'এইচএসসি রিসোর্স',
  'College Admission': 'কলেজ ভর্তি',
  'School Admission': 'স্কুল ভর্তি',
  'Admission Circular': 'ভর্তি বিজ্ঞপ্তি',
  'Admission Result': 'ভর্তি ফলাফল',
  'Admission Guidelines': 'ভর্তি নির্দেশিকা',
  'Government Jobs': 'সরকারি চাকরি',
  'Private Jobs': 'বেসরকারি চাকরি',
  'Remote Jobs': 'রিমোট চাকরি',
  'SSC Model Test': 'এসএসসি মডেল টেস্ট',
  'HSC Model Test': 'এইচএসসি মডেল টেস্ট',
  'University Admission Test': 'বিশ্ববিদ্যালয় ভর্তি পরীক্ষা',
  'BCS Model Test': 'বিসিএস মডেল টেস্ট',
  'Bank Job Test': 'ব্যাংক জব টেস্ট',
  'English Test': 'ইংরেজি টেস্ট',
  'General Knowledge Test': 'সাধারণ জ্ঞান টেস্ট',
  'Free PDF Notes': 'ফ্রি পিডিএফ নোট',
  'Free Ebooks': 'ফ্রি ই-বুক',
  'Previous Year Questions': 'বিগত বছরের প্রশ্ন',
  'Exam Suggestions': 'পরীক্ষার সাজেশন',
  Syllabus: 'সিলেবাস',
  'Study Materials': 'স্টাডি ম্যাটেরিয়ালস',
  'Job Preparation Resources': 'চাকরি প্রস্তুতির রিসোর্স',
  'Admission Preparation Resources': 'ভর্তি প্রস্তুতির রিসোর্স',
};
