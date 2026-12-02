import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  GraduationCap,
  FlaskConical,
  Landmark,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ClipboardCheck,
  FileText,
  Layers,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  getBundleProducts,
  NOTE_BUNDLES,
  NoteBundleItem,
  PageId,
  PRODUCTS,
  ProductItem,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export type AcademicClassId =
  | 'class-1'
  | 'class-2'
  | 'class-3'
  | 'class-4'
  | 'class-5'
  | 'class-6'
  | 'class-7'
  | 'class-8'
  | 'class-9'
  | 'class-10'
  | 'class-11'
  | 'class-12'
  | 'ssc'
  | 'hsc';

export type AcademicLevelFilter = 'all' | 'primary' | 'secondary' | 'higher';

export type AcademicStreamId = 'all' | 'science' | 'humanities' | 'business';

interface AcademicViewProps {
  initialSelection?: string;
  onOpenProduct: (product: ProductItem) => void;
  onOpenBundle: (bundle: NoteBundleItem) => void;
  onNavigate: (page: PageId) => void;
}

interface ClassOption {
  id: AcademicClassId;
  bn: string;
  en: string;
  level: 'primary' | 'junior' | 'secondary' | 'higher';
  hasStreams: boolean;
}

const CLASS_OPTIONS: ClassOption[] = [
  { id: 'class-1', bn: '১ম শ্রেণি', en: 'Class 1', level: 'primary', hasStreams: false },
  { id: 'class-2', bn: '২য় শ্রেণি', en: 'Class 2', level: 'primary', hasStreams: false },
  { id: 'class-3', bn: '৩য় শ্রেণি', en: 'Class 3', level: 'primary', hasStreams: false },
  { id: 'class-4', bn: '৪র্থ শ্রেণি', en: 'Class 4', level: 'primary', hasStreams: false },
  { id: 'class-5', bn: '৫ম শ্রেণি', en: 'Class 5', level: 'primary', hasStreams: false },
  { id: 'class-6', bn: '৬ষ্ঠ শ্রেণি', en: 'Class 6', level: 'junior', hasStreams: false },
  { id: 'class-7', bn: '৭ম শ্রেণি', en: 'Class 7', level: 'junior', hasStreams: false },
  { id: 'class-8', bn: '৮ম শ্রেণি', en: 'Class 8', level: 'junior', hasStreams: false },
  { id: 'class-9', bn: '৯ম শ্রেণি', en: 'Class 9', level: 'secondary', hasStreams: true },
  { id: 'class-10', bn: '১০ম শ্রেণি', en: 'Class 10', level: 'secondary', hasStreams: true },
  { id: 'class-11', bn: '১১শ শ্রেণি', en: 'Class 11', level: 'higher', hasStreams: true },
  { id: 'class-12', bn: '১২শ শ্রেণি', en: 'Class 12', level: 'higher', hasStreams: true },
  { id: 'ssc', bn: 'এসএসসি প্রস্তুতি', en: 'SSC Prep', level: 'secondary', hasStreams: true },
  { id: 'hsc', bn: 'এইচএসসি প্রস্তুতি', en: 'HSC Prep', level: 'higher', hasStreams: true },
];

interface SubjectCardItem {
  nameBn: string;
  nameEn: string;
  topicsBn: string;
  topicsEn: string;
  tagBn: string;
  tagEn: string;
  accent: string;
}

function parseInitialSelection(raw?: string): {
  cls: AcademicClassId;
  stream: AcademicStreamId;
} {
  if (!raw) return { cls: 'class-10', stream: 'all' };
  const [clsPart, streamPart] = raw.toLowerCase().split(':');
  if (clsPart === 'primary') return { cls: 'class-1', stream: 'all' };
  if (clsPart === 'secondary') return { cls: 'class-6', stream: 'all' };
  if (clsPart === 'college') return { cls: 'class-11', stream: 'all' };
  const validClass = CLASS_OPTIONS.find((c) => c.id === clsPart)?.id || 'class-10';
  const validStream: AcademicStreamId =
    streamPart === 'science' || streamPart === 'humanities' || streamPart === 'business'
      ? streamPart
      : 'all';
  return { cls: validClass, stream: validStream };
}

export const AcademicView: React.FC<AcademicViewProps> = ({
  initialSelection,
  onOpenProduct,
  onOpenBundle,
  onNavigate,
}) => {
  const { lang, t } = useLanguage();
  const parsed = useMemo(() => parseInitialSelection(initialSelection), [initialSelection]);

  const [selectedClass, setSelectedClass] = useState<AcademicClassId>(parsed.cls);
  const [selectedStream, setSelectedStream] = useState<AcademicStreamId>(parsed.stream);
  const [levelFilter, setLevelFilter] = useState<AcademicLevelFilter>('all');
  const subjectsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const next = parseInitialSelection(initialSelection);
    setSelectedClass(next.cls);
    setSelectedStream(next.stream);
    const info = CLASS_OPTIONS.find((c) => c.id === next.cls);
    if (info?.level === 'primary') {
      setLevelFilter('primary');
    } else if (info?.level === 'junior' || info?.level === 'secondary') {
      setLevelFilter(initialSelection ? 'secondary' : 'all');
    } else if (info?.level === 'higher') {
      setLevelFilter('higher');
    } else {
      setLevelFilter('all');
    }
  }, [initialSelection]);

  const activeClassInfo =
    CLASS_OPTIONS.find((c) => c.id === selectedClass) || CLASS_OPTIONS[9];

  const visibleClassOptions = useMemo(() => {
    if (levelFilter === 'primary') {
      return CLASS_OPTIONS.filter((c) => c.level === 'primary');
    }
    if (levelFilter === 'secondary') {
      return CLASS_OPTIONS.filter((c) => c.level === 'junior' || c.level === 'secondary');
    }
    if (levelFilter === 'higher') {
      return CLASS_OPTIONS.filter((c) => c.level === 'higher');
    }
    return CLASS_OPTIONS;
  }, [levelFilter]);

  const handleSelectLevel = (nextLevel: AcademicLevelFilter) => {
    setLevelFilter(nextLevel);
    if (nextLevel === 'primary') {
      if (activeClassInfo.level !== 'primary') {
        setSelectedClass('class-1');
        setSelectedStream('all');
      }
    } else if (nextLevel === 'secondary') {
      if (activeClassInfo.level !== 'junior' && activeClassInfo.level !== 'secondary') {
        setSelectedClass('class-6');
        setSelectedStream('all');
      }
    } else if (nextLevel === 'higher') {
      if (activeClassInfo.level !== 'higher') {
        setSelectedClass('class-11');
      }
    }
  };

  const subjectsForSelection = useMemo((): SubjectCardItem[] => {
    if (activeClassInfo.level === 'primary') {
      const isUpperPrimary =
        selectedClass === 'class-3' ||
        selectedClass === 'class-4' ||
        selectedClass === 'class-5';
      return [
        {
          nameBn: 'আমার বাংলা বই ও সহজ ব্যাকরণ',
          nameEn: 'Bangla & Foundation Grammar',
          topicsBn: isUpperPrimary
            ? 'গদ্য-পদ্য পাঠ, শব্দের অর্থ, যুক্তবর্ণ, বিরামচিহ্ন ও রচনা লিখন'
            : 'স্বরবর্ণ-ব্যঞ্জনবর্ণ, সহজ শব্দ গঠন, ছড়া-গল্প ও হাতের লেখা অনুশীলন',
          topicsEn: isUpperPrimary
            ? 'Stories, poetry comprehension, punctuation & short essay writing'
            : 'Alphabet phonics, simple word formation, rhymes & guided reading',
          tagBn: 'প্রাথমিক NCTB',
          tagEn: 'Primary NCTB',
          accent: 'bg-[#FFFBEB] text-[#D97706]',
        },
        {
          nameBn: 'প্রাথমিক গণিত',
          nameEn: 'Primary Mathematics',
          topicsBn: isUpperPrimary
            ? 'চার প্রক্রিয়া, গ.সা.গু-ল.সা.গু, ভগ্নাংশ, শতকরা ও জ্যামিতিক পরিমাপ'
            : 'সংখ্যা গণনা, নামতা, যোগ-বিয়োগ-গুণ-ভাগ ও দৈনন্দিন কথার অঙ্ক',
          topicsEn: isUpperPrimary
            ? 'Four operations, LCM/HCF, fractions, percentages & geometry basics'
            : 'Number sense, multiplication tables, basic arithmetic & word problems',
          tagBn: 'ধাপে ধাপে অঙ্ক',
          tagEn: 'Step-by-Step Math',
          accent: 'bg-[#EFF6FF] text-[#2563EB]',
        },
        {
          nameBn: 'English for Today',
          nameEn: 'English for Today (Primary)',
          topicsBn: isUpperPrimary
            ? 'Seen passage, WH-questions, basic tenses ও paragraph practice'
            : 'English alphabet, everyday vocabulary, rhymes ও simple sentences',
          topicsEn: isUpperPrimary
            ? 'Reading passages, WH-questions, basic tenses & guided paragraphs'
            : 'Phonics, everyday vocabulary, rhymes & simple sentence building',
          tagBn: 'ইংরেজি ভিত্তি',
          tagEn: 'English Basics',
          accent: 'bg-[#FDF2F8] text-[#C02080]',
        },
        {
          nameBn: isUpperPrimary
            ? 'প্রাথমিক বিজ্ঞান ও বাংলাদেশ পরিচিতি'
            : 'পরিবেশ পরিচিতি ও চিত্রাঙ্কন',
          nameEn: isUpperPrimary
            ? 'Primary Science & Bangladesh Studies'
            : 'Environment & Creative Learning',
          topicsBn: isUpperPrimary
            ? 'জীব ও পরিবেশ, স্বাস্থ্যবিধি, আবহাওয়া, বাংলাদেশের ইতিহাস ও মানচিত্র'
            : 'আমাদের পরিবেশ, ঋতু, সামাজিক নিয়ম, স্বাস্থ্যবিধি ও সৃজনশীল অনুশীলন',
          topicsEn: isUpperPrimary
            ? 'Living things, hygiene, weather, Bangladesh history & map skills'
            : 'Surroundings, seasons, good habits, hygiene & creative worksheets',
          tagBn: isUpperPrimary ? 'বিজ্ঞান ও সমাজ' : 'সৃজনশীল পাঠ',
          tagEn: isUpperPrimary ? 'Science & BGS' : 'Activity Guide',
          accent: 'bg-[#F0FDF4] text-[#16A34A]',
        },
      ];
    }

    if (activeClassInfo.level === 'junior') {
      return [
        {
          nameBn: 'সাধারণ গণিত',
          nameEn: 'Mathematics',
          topicsBn: 'পাটিগণিত, বীজগণিতীয় রাশি, জ্যামিতি ও উপপাদ্য সমাধান',
          topicsEn: 'Arithmetic, algebraic expressions, geometry theorems & drills',
          tagBn: 'NCTB বোর্ড বই',
          tagEn: 'NCTB Aligned',
          accent: 'bg-[#EFF6FF] text-[#2563EB]',
        },
        {
          nameBn: 'বিজ্ঞান ও প্রযুক্তি',
          nameEn: 'Science & Tech',
          topicsBn: 'কোষ বিভাজন, রাসায়নিক বিক্রিয়া, বল ও আলোর প্রতিফলন',
          topicsEn: 'Cell division, chemical reactions, motion & light optics',
          tagBn: 'ডায়াগ্রাম নোট',
          tagEn: 'Visual Diagrams',
          accent: 'bg-[#F0FDF4] text-[#16A34A]',
        },
        {
          nameBn: 'ইংরেজি ১ম ও ২য় পত্র',
          nameEn: 'English 1st & 2nd Paper',
          topicsBn: 'Grammar foundation, Seen/Unseen passage ও Paragraph writing',
          topicsEn: 'Grammar foundation, reading comprehension & guided writing',
          tagBn: 'গ্রামার প্র্যাকটিস',
          tagEn: 'Grammar Drill',
          accent: 'bg-[#FDF2F8] text-[#C02080]',
        },
        {
          nameBn: 'বাংলা ও আইসিটি',
          nameEn: 'Bangla & ICT',
          topicsBn: 'গদ্য-পদ্য সৃজনশীল, ব্যাকরণ ও ডিজিটাল লিটারেসি কুইজ',
          topicsEn: 'Literature CQ notes, Bangla grammar & foundational ICT',
          tagBn: 'এমসিকিউ ব্যাংক',
          tagEn: 'MCQ Bank',
          accent: 'bg-[#F5F3FF] text-[#7C3AED]',
        },
      ];
    }

    if (selectedStream === 'humanities') {
      return [
        {
          nameBn: 'ইতিহাস ও বিশ্বসভ্যতা',
          nameEn: 'History & Civilization',
          topicsBn: 'মুক্তিযুদ্ধের ইতিহাস, প্রাচীন বাংলা ও আন্তর্জাতিক ঘটনাপ্রবাহ',
          topicsEn: 'Liberation war timeline, Bengal history & world civilizations',
          tagBn: 'টাইমলাইন চার্ট',
          tagEn: 'Timeline Notes',
          accent: 'bg-[#FFFBEB] text-[#D97706]',
        },
        {
          nameBn: 'পৌরনীতি ও সুশাসন',
          nameEn: 'Civics & Good Governance',
          topicsBn: 'সংবিধান, মৌলিক অধিকার, প্রশাসন কাঠামো ও নাগরিকত্ব',
          topicsEn: 'Constitution, fundamental rights & governance frameworks',
          tagBn: 'বোর্ড সৃজনশীল',
          tagEn: 'Board CQ',
          accent: 'bg-[#EFF6FF] text-[#2563EB]',
        },
        {
          nameBn: 'অর্থনীতি ও যুক্তিবিদ্যা',
          nameEn: 'Economics & Logic',
          topicsBn: 'চাহিদা-যোগান সূচি, জাতীয় আয়, গ্রাফ ও বিশ্লেষণমূলক প্রশ্ন',
          topicsEn: 'Supply-demand curves, national income & analytical questions',
          tagBn: 'গ্রাফ ও সূত্র',
          tagEn: 'Graphs & Key',
          accent: 'bg-[#F0FDF4] text-[#16A34A]',
        },
        {
          nameBn: 'বাংলা, ইংরেজি ও আইসিটি',
          nameEn: 'Compulsory Bangla, English & ICT',
          topicsBn: 'সব বিভাগের আবশ্যিক বিষয়ের বোর্ড প্রশ্ন ও শর্ট সাজেশন',
          topicsEn: 'Core compulsory board CQ, grammar rules & ICT logic gates',
          tagBn: 'আবশ্যিক',
          tagEn: 'Compulsory',
          accent: 'bg-[#FDF2F8] text-[#C02080]',
        },
      ];
    }

    if (selectedStream === 'business') {
      return [
        {
          nameBn: 'হিসাববিজ্ঞান',
          nameEn: 'Accounting',
          topicsBn: 'জাবেদা, খতিয়ান, রেওয়ামিল, আর্থিক বিবরণী ও নগদ প্রবাহ',
          topicsEn: 'Journal, ledger, trial balance, financial statements & cash flow',
          tagBn: 'অঙ্ক সমাধান',
          tagEn: 'Solved Ledgers',
          accent: 'bg-[#F0FDFA] text-[#0D9488]',
        },
        {
          nameBn: 'ফিন্যান্স, ব্যাংকিং ও বিমা',
          nameEn: 'Finance, Banking & Insurance',
          topicsBn: 'অর্থের সময়মূল্য, মূলধন ব্যয়, ঝুঁকি ও ব্যাংকিং নীতিমালা',
          topicsEn: 'Time value of money, cost of capital, risk & central banking',
          tagBn: 'ফর্মুলা শিট',
          tagEn: 'Formula Sheet',
          accent: 'bg-[#EFF6FF] text-[#2563EB]',
        },
        {
          nameBn: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা',
          nameEn: 'Business Organization & Management',
          topicsBn: 'ব্যবসায়ের ধরন, অংশীদারিত্ব, নেতৃত্ব ও নিয়ন্ত্রণ প্রক্রিয়া',
          topicsEn: 'Business structures, joint stock, leadership & management',
          tagBn: 'সৃজনশীল ব্যাংক',
          tagEn: 'CQ Bank',
          accent: 'bg-[#FFFBEB] text-[#D97706]',
        },
        {
          nameBn: 'উৎপাদন ব্যবস্থাপনা ও আইসিটি',
          nameEn: 'Marketing, Production & ICT',
          topicsBn: 'বিপণন মিশ্রণ, বণ্টন প্রণালি এবং আইসিটি ডেটাবেস-HTML',
          topicsEn: 'Marketing mix, distribution channels & ICT HTML/Database',
          tagBn: 'বোর্ড সাজেশন',
          tagEn: 'Board Tips',
          accent: 'bg-[#FDF2F8] text-[#C02080]',
        },
      ];
    }

    // Default Science / All for Secondary & Higher Secondary
    const isHsc = activeClassInfo.level === 'higher';
    return [
      {
        nameBn: isHsc ? 'পদার্থবিজ্ঞান ১ম ও ২য় পত্র' : 'পদার্থবিজ্ঞান (SSC)',
        nameEn: isHsc ? 'HSC Physics 1st & 2nd' : 'SSC Physics',
        topicsBn: 'ভেক্টর, গতিবিদ্যা, কাজ-শক্তি, তাপগতিবিদ্যা ও আধুনিক পদার্থবিজ্ঞান',
        topicsEn: 'Vectors, dynamics, work-energy, thermodynamics & optics formulas',
        tagBn: 'হ্যান্ডনোট',
        tagEn: 'Handnote',
        accent: 'bg-[#EFF6FF] text-[#2563EB]',
      },
      {
        nameBn: isHsc ? 'উচ্চতর গণিত (ক্যালকুলাস ও ভেক্টর)' : 'সাধারণ ও উচ্চতর গণিত',
        nameEn: isHsc ? 'HSC Higher Math' : 'SSC General & Higher Math',
        topicsBn: 'ত্রিকোণমিতি, কনিক্স, অন্তরীকরণ, যোগজীকরণ ও জ্যামিতি উপপাদ্য',
        topicsEn: 'Trigonometry, conics, calculus, geometry proofs & board CQs',
        tagBn: 'সমাধান ব্যাংক',
        tagEn: 'Worked Proofs',
        accent: 'bg-[#F5F3FF] text-[#7C3AED]',
      },
      {
        nameBn: isHsc ? 'রসায়ন ও জীববিজ্ঞান' : 'রসায়ন ও জীববিজ্ঞান (SSC)',
        nameEn: 'Chemistry & Biology',
        topicsBn: 'জৈব রসায়ন, পরিমাণগত রসায়ন, উদ্ভিদবিজ্ঞান ও মানব শারীরতত্ত্ব',
        topicsEn: 'Organic chemistry maps, stoichiometry & labeled biology notes',
        tagBn: 'রিঅ্যাকশন ম্যাপ',
        tagEn: 'Concept Maps',
        accent: 'bg-[#F0FDF4] text-[#16A34A]',
      },
      {
        nameBn: 'বাংলা, ইংরেজি ও আইসিটি',
        nameEn: 'Bangla, English & ICT',
        topicsBn: 'লজিক গেট, সংখ্যা পদ্ধতি, এইচটিএমএল এবং ইংরেজি গ্রামার মাস্টারি',
        topicsEn: 'Number systems, logic gates, HTML & high-yield English grammar',
        tagBn: 'বোর্ড আবশ্যিক',
        tagEn: 'Core Subjects',
        accent: 'bg-[#FDF2F8] text-[#C02080]',
      },
    ];
  }, [activeClassInfo.level, selectedClass, selectedStream]);

  const recommendedProducts = useMemo(() => {
    const targetCategory =
      activeClassInfo.level === 'higher' ? 'college' : 'school';

    const matched = PRODUCTS.filter((p) => {
      if (activeClassInfo.level === 'primary' || selectedClass === 'class-8') {
        return p.category === 'school';
      }
      if (targetCategory === 'college') {
        return p.category === 'college' || p.id === 'english-grammar-handbook';
      }
      return p.category === 'school' || p.id === 'hsc-physics-master';
    });

    return matched.slice(0, 4);
  }, [activeClassInfo.level, selectedClass]);

  const matchingAcademicBundle = useMemo(() => {
    const targetId =
      activeClassInfo.level === 'higher' ? 'bundle-hsc-science' : 'bundle-ssc-complete';
    return NOTE_BUNDLES.find((b) => b.id === targetId) ?? NOTE_BUNDLES[0];
  }, [activeClassInfo.level]);

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Sky-Blue Academic Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <GraduationCap className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('একাডেমিক ক্লাসরুম (১ম – ১২শ শ্রেণি)', 'Academic Hub · Class 1 to 12 & SSC/HSC')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t(
                '১ম থেকে দ্বাদশ শ্রেণির সম্পূর্ণ একাডেমিক ও বোর্ড প্রস্তুতি',
                'Complete Academic Notes & Board Prep for Class 1–12',
              )}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-xl leading-relaxed">
              {t(
                'প্রাথমিক (১ম–৫ম), মাধ্যমিক (৬ষ্ঠ–১০ম) এবং উচ্চ মাধ্যমিকের বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগের এনসিটিবি পাঠ্যবই ভিত্তিক হ্যান্ডনোট, সূত্রের শিট ও মডেল টেস্ট এক প্ল্যাটফর্মেই।',
                'Structured NCTB chapter guides for Primary (1–5), Secondary (6–10), and Higher Secondary (Science, Humanities & Business Studies) along with SSC/HSC mock exams.',
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  subjectsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t('শ্রেণি ও বিষয় দেখুন', 'Explore Class Subjects')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('model-test')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{t('এসএসসি/এইচএসসি মডেল টেস্ট', 'SSC / HSC Model Test')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/95 border border-[#DCEBFA] shadow-md p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#ECEEF6] pb-3">
                <div>
                  <p className="text-[11px] font-bold text-[#2540C8] uppercase tracking-wider">
                    {t('সক্রিয় শ্রেণি নির্বাচিত', 'Selected Curriculum')}
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#1E2557]">
                    {lang === 'BN' ? activeClassInfo.bn : activeClassInfo.en}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-[#EBF4FD] text-[#2540C8] flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                {[
                  {
                    value: '১–১২',
                    valueEn: '1–12',
                    label: t('সকল শ্রেণি', 'All Classes'),
                  },
                  {
                    value: '৩টি স্তর',
                    valueEn: '3 Levels',
                    label: t('প্রাথমিক–কলেজ', 'Primary to HSC'),
                  },
                  {
                    value: '১০০%',
                    valueEn: '100%',
                    label: t('NCTB সিলেবাস', 'NCTB Syllabus'),
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-[#F4F5FA] p-3 border border-[#E5E8F5]"
                  >
                    <p className="font-display text-base font-extrabold text-[#233488] tabular-nums">
                      {lang === 'BN' ? stat.value : stat.valueEn}
                    </p>
                    <p className="text-[11px] font-medium text-[#5A5F76] mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 2. Interactive Class & Stream Selector */}
        <section ref={subjectsRef} className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#C02080] uppercase tracking-wider">
                {t('শ্রেণি নির্বাচন করুন', 'Select Your Class')}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557] mt-0.5">
                {t('শ্রেণি ও বিভাগ ভিত্তিক পাঠ্যসূচি', 'Class & Stream Curriculum Breakdown')}
              </h2>
            </div>

            {activeClassInfo.hasStreams && (
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E2E8F0] rounded-xl">
                {[
                  { id: 'all' as const, bn: 'সব বিভাগ', en: 'All Streams', icon: Layers },
                  { id: 'science' as const, bn: 'বিজ্ঞান', en: 'Science', icon: FlaskConical },
                  { id: 'humanities' as const, bn: 'মানবিক', en: 'Humanities', icon: Landmark },
                  { id: 'business' as const, bn: 'ব্যবসায় শিক্ষা', en: 'Business Studies', icon: Briefcase },
                ].map(({ id, bn, en, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedStream(id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedStream === id
                        ? 'bg-[#2540C8] text-white shadow-xs'
                        : 'text-[#4B526E] hover:text-[#C02080] hover:bg-[#FDF2F8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{lang === 'BN' ? bn : en}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Education Level Switcher (Primary / Secondary / Higher Secondary) */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('শিক্ষা স্তর নির্বাচন করুন', 'Filter by education level')}>
            {[
              { id: 'all' as const, bn: 'সকল স্তর (১ম–১২শ)', en: 'All Levels (1–12)' },
              { id: 'primary' as const, bn: 'প্রাথমিক (১ম–৫ম)', en: 'Primary (1–5)' },
              { id: 'secondary' as const, bn: 'মাধ্যমিক (৬ষ্ঠ–১০ম ও SSC)', en: 'Secondary (6–10 & SSC)' },
              { id: 'higher' as const, bn: 'উচ্চ মাধ্যমিক (১১শ–১২শ ও HSC)', en: 'Higher Secondary (11–12 & HSC)' },
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                aria-pressed={levelFilter === lvl.id}
                onClick={() => handleSelectLevel(lvl.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                  levelFilter === lvl.id
                    ? 'bg-[#1E2557] border-[#1E2557] text-white shadow-xs'
                    : 'bg-white border-[#E2E8F0] text-[#4B526E] hover:border-[#C02080]/50 hover:text-[#C02080] hover:bg-[#FDF2F8]'
                }`}
              >
                {lang === 'BN' ? lvl.bn : lvl.en}
              </button>
            ))}
          </div>

          {/* Class Pills Strip */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {visibleClassOptions.map((cls) => {
              const active = selectedClass === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedClass(cls.id);
                    if (!cls.hasStreams) setSelectedStream('all');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2540C8] border-[#2540C8] text-white shadow-sm'
                      : 'bg-white border-[#E2E8F0] text-[#1E2557] hover:border-[#C02080]/50 hover:bg-[#FDF2F8] hover:text-[#C02080]'
                  }`}
                >
                  {lang === 'BN' ? cls.bn : cls.en}
                </button>
              );
            })}
          </div>

          {/* Dynamic Subject Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subjectsForSelection.map((subj) => (
              <article
                key={subj.nameEn}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-5 hover:shadow-md hover:border-[#2540C8]/30 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${subj.accent}`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{lang === 'BN' ? subj.tagBn : subj.tagEn}</span>
                  </span>

                  <h3 className="font-display text-base font-bold text-[#1E2557] leading-snug">
                    {lang === 'BN' ? subj.nameBn : subj.nameEn}
                  </h3>

                  <p className="text-xs text-[#5A5F76] leading-relaxed">
                    {lang === 'BN' ? subj.topicsBn : subj.topicsEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#ECEEF6] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('free-resources')}
                    className="text-xs font-semibold text-[#2540C8] hover:text-[#C02080] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{t('ফ্রি সিলেবাস', 'Free Syllabus')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('model-test')}
                    className="text-xs font-semibold text-[#5A5F76] hover:text-[#C02080] transition-colors cursor-pointer"
                  >
                    {t('কুইজ →', 'Quiz →')}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Recommended Academic Handnotes & Ebooks */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                {t(
                  `${activeClassInfo.bn}-এর জন্য সেরা ই-বুক ও হ্যান্ডনোট`,
                  `Recommended Handnotes & Ebooks for ${activeClassInfo.en}`,
                )}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5">
                {t(
                  'বোর্ড পরীক্ষার সৃজনশীল (CQ) ও বহুনির্বাচনি (MCQ) প্রস্তুতির জন্য বিশেষভাবে সংকলিত',
                  'Curated digital study packs with diagrams, worked formulas, and board question banks',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ebooks')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] cursor-pointer"
            >
              <span>{t('সব ই-বুক দেখুন', 'Browse Full Store')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {recommendedProducts.map((product) => {
              const discountPct = Math.max(
                0,
                Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
              );
              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#E2E8F0] p-3.5 hover:shadow-lg transition-all flex flex-col h-full"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    aria-label={t(`${product.title} বিস্তারিত দেখুন`, `View details for ${product.title}`)}
                    className="relative bg-[#F4F5FA] rounded-xl aspect-[3/4] overflow-hidden cursor-pointer block w-full"
                  >
                    {discountPct > 0 && (
                      <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-[#C02080] text-white text-[11px] font-bold tabular-nums">
                        -{discountPct}%
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={`${product.title} — ${product.type} cover`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-150"
                    />
                  </button>

                  <div className="pt-3.5 flex-1 flex flex-col gap-2">
                    <div>
                      <p className="text-[11px] font-semibold text-[#C02080] truncate">
                        {product.type} · {product.classLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="text-left block w-full cursor-pointer mt-1"
                      >
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors line-clamp-2 min-h-[2.6em] leading-snug">
                          {product.title}
                        </h3>
                      </button>
                      <p className="text-xs text-[#5A5F76] mt-1 tabular-nums">
                        {product.pages} {t('পৃষ্ঠা', 'pages')} · {product.fileSize}
                      </p>
                    </div>

                    <div className="mt-auto space-y-2.5 pt-2.5 border-t border-[#ECEEF6]">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-base font-extrabold text-[#2540C8]">
                          ৳{product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-[#5A5F76]/70 line-through">
                            ৳{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                        <span>{t('এখনই কিনুন', 'Buy Now')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {(() => {
            const bundleItems = getBundleProducts(matchingAcademicBundle);
            const totalPages = bundleItems.reduce((s, p) => s + p.pages, 0);
            const savings = Math.max(
              0,
              matchingAcademicBundle.originalTotalPrice - matchingAcademicBundle.bundlePrice,
            );
            return (
              <div className="rounded-2xl bg-white border border-[#DCE4F0] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex items-center -space-x-3 shrink-0">
                    {bundleItems.slice(0, 3).map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-16 object-cover rounded-lg border-2 border-white shadow-sm"
                      />
                    ))}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] font-bold text-[#C02080] tabular-nums">
                      {t('কম্বো বান্ডিল অফার', 'Academic Notes Bundle')} · {bundleItems.length}{' '}
                      {t('টি নোট', 'Notes')} · {totalPages} {t('পৃষ্ঠা', 'Pages')}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1E2557]">
                      {lang === 'BN'
                        ? matchingAcademicBundle.titleBn
                        : matchingAcademicBundle.titleEn}
                    </h3>
                    <p className="text-xs text-[#5A5F76] truncate">
                      {lang === 'BN'
                        ? matchingAcademicBundle.subtitleBn
                        : matchingAcademicBundle.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <div className="tabular-nums">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#2540C8]">
                        ৳{matchingAcademicBundle.bundlePrice}
                      </span>
                      <span className="text-xs text-[#5A5F76] line-through">
                        ৳{matchingAcademicBundle.originalTotalPrice}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#C02080]">
                      {t(`সাশ্রয় ৳${savings}`, `Save ৳${savings}`)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBundle(matchingAcademicBundle)}
                    className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{t('বান্ডিল প্রিভিউ ও কিনুন', 'Preview & Buy Bundle')}</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </section>

        {/* 4. Warm Cream SSC & HSC Resource Strip */}
        <section className="rounded-3xl bg-[#FFF7E3] border border-[#F4E5BD] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C02080] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>{t('বোর্ড পরীক্ষা ২০২৬ প্রস্তুতি প্যাক', 'Board Exam 2026 Readiness')}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
              {t(
                'বিনামূল্যে সংক্ষিপ্ত সিলেবাস, ফর্মুলা শিট ও সাজেশন ডাউনলোড করুন',
                'Get Free Short Syllabi, Formula Sheets & Final Board Suggestions',
              )}
            </h2>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-xs font-semibold text-[#4B526E]">
              {[
                t('এসএসসি ও এইচএসসি শর্ট সিলেবাস', 'SSC & HSC Short Syllabus'),
                t('সকল অধ্যায়ের সূত্রের শিট', 'Chapter Formula Sheets'),
                t('বিগত ৭ বছরের বোর্ড প্রশ্ন', '7 Years Board Questions'),
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('free-resources')}
              className="px-5 py-3 rounded-xl bg-[#233488] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('ফ্রি রিসোর্স দেখুন', 'Open Free Resources')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('model-test')}
              className="px-5 py-3 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('অনলাইন পরীক্ষা দিন', 'Take Live Test')}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
