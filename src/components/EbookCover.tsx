import React, { useId } from 'react';
import { ProductItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface EbookCoverProps {
  product: ProductItem;
  className?: string;
}

interface CoverConfig {
  titleBn: string;
  titleEn: string;
  subBn: string;
  subEn: string;
  classBn: string;
  classEn: string;
  guideTopBn: string;
  guideTopEn: string;
  bannerLabel: string;
  motif: 'physics' | 'bcs' | 'math' | 'english' | 'science' | 'admission';
  theme: {
    bgTop: string;
    bgMid: string;
    bgBot: string;
    ribbon: string;
    accent: string;
    softGlow: string;
    footerBg: string;
  };
  featuresBn: string[];
  featuresEn: string[];
}

const COVER_CONFIGS: Record<string, CoverConfig> = {
  'hsc-physics-master': {
    titleBn: 'পদার্থবিজ্ঞান',
    titleEn: 'PHYSICS',
    subBn: '১ম ও ২য় পত্র',
    subEn: '1st & 2nd Paper',
    classBn: 'একাদশ-দ্বাদশ শ্রেণি',
    classEn: 'Class 11–12 (HSC)',
    guideTopBn: 'HSC প্রস্তুতির পূর্ণাঙ্গ সহায়ক বই',
    guideTopEn: 'Complete HSC Prep Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'physics',
    theme: {
      bgTop: '#163D8C',
      bgMid: '#2872E5',
      bgBot: '#112E6B',
      ribbon: '#0D2354',
      accent: '#F97316',
      softGlow: '#93C5FD',
      footerBg: '#0E275E',
    },
    featuresBn: [
      'সূত্র ও ধারণার সহজ ব্যাখ্যা',
      'মূল টপিকের শর্ট সামারি',
      'অধ্যায়ভিত্তিক CQ ও MCQ',
      'বোর্ড পরীক্ষার প্রশ্ন ও সমাধান',
    ],
    featuresEn: [
      'Clear Formula Breakdowns',
      'Key Topic Summaries',
      'Chapter CQ & MCQ Bank',
      'Board Exam Solutions',
    ],
  },
  'bcs-preparation-guide': {
    titleBn: 'বিসিএস গাইড',
    titleEn: 'BCS GUIDE',
    subBn: 'প্রিলি ও লিখিত',
    subEn: 'Prelim & Written',
    classBn: 'বিসিএস ও সরকারি চাকরি',
    classEn: 'BCS & Govt Jobs',
    guideTopBn: 'চাকরি প্রস্তুতির পূর্ণাঙ্গ ডাইজেস্ট',
    guideTopEn: 'Complete Job Prep Digest',
    bannerLabel: 'MASTER BOOK',
    motif: 'bcs',
    theme: {
      bgTop: '#0F4466',
      bgMid: '#1D74A8',
      bgBot: '#0B314D',
      ribbon: '#082338',
      accent: '#F59E0B',
      softGlow: '#7DD3FC',
      footerBg: '#08263D',
    },
    featuresBn: [
      'বাংলা ও ইংরেজি পূর্ণাঙ্গ পাঠ',
      'বাংলাদেশ ও আন্তর্জাতিক বিষয়',
      'বিগত বিসিএস প্রশ্ন ও ব্যাখ্যা',
      'মানসিক দক্ষতা ও মডেল টেস্ট',
    ],
    featuresEn: [
      'Bangla & English Digest',
      'BD & Global Affairs',
      'Past BCS Solved Archive',
      'Mental Ability & Mocks',
    ],
  },
  'ssc-math-complete': {
    titleBn: 'সাধারণ গণিত',
    titleEn: 'GENERAL MATH',
    subBn: 'জ্যামিতি ও ত্রিকোণমিতি',
    subEn: 'Algebra & Geometry',
    classBn: 'নবম-দশম শ্রেণি',
    classEn: 'Class 9–10 (SSC)',
    guideTopBn: 'SSC প্রস্তুতির পূর্ণাঙ্গ সহায়ক বই',
    guideTopEn: 'Complete SSC Prep Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'math',
    theme: {
      bgTop: '#1A4498',
      bgMid: '#2E7BF0',
      bgBot: '#14357A',
      ribbon: '#0E265B',
      accent: '#EA580C',
      softGlow: '#BAE6FD',
      footerBg: '#102B68',
    },
    featuresBn: [
      'প্রতিটি উপপাদ্যের সহজ প্রমাণ',
      'বীজগণিত ও ত্রিকোণমিতি টিপস',
      'অধ্যায়ভিত্তিক CQ ও MCQ',
      'সব বোর্ডের প্রশ্ন ও সমাধান',
    ],
    featuresEn: [
      'Step-by-Step Theorems',
      'Algebra & Trig Shortcuts',
      'Chapter CQ & MCQ Bank',
      'All-Board Solved Papers',
    ],
  },
  'english-grammar-handbook': {
    titleBn: 'ইংরেজি গ্রামার',
    titleEn: 'ENGLISH',
    subBn: 'গ্রামার ও রাইটিং',
    subEn: 'Grammar Handbook',
    classBn: '৬ষ্ঠ–১২শ ও এডমিশন',
    classEn: 'Class 6–12 & Admission',
    guideTopBn: 'ইংরেজি দক্ষতার পূর্ণাঙ্গ সহায়ক',
    guideTopEn: 'Essential Grammar Guide',
    bannerLabel: 'HANDBOOK',
    motif: 'english',
    theme: {
      bgTop: '#23368C',
      bgMid: '#3B5AD1',
      bgBot: '#182668',
      ribbon: '#111B4E',
      accent: '#EC4899',
      softGlow: '#C7D2FE',
      footerBg: '#131E57',
    },
    featuresBn: [
      'গ্রামারের নিয়মের সহজ ব্যাখ্যা',
      'রাইট ফর্ম অব ভার্ব ও টেন্স',
      'মডিফায়ার ও ট্রান্সফর্মেশন',
      'বোর্ড ও ভর্তি প্রশ্ন অনুশীলন',
    ],
    featuresEn: [
      'Crystal-Clear Grammar Rules',
      'Tenses & Right Form Verbs',
      'Modifiers & Transformation',
      'Board & Admission Drills',
    ],
  },
  'class-8-science-handnote': {
    titleBn: 'বিজ্ঞান ও গণিত',
    titleEn: 'SCIENCE & MATH',
    subBn: 'অধ্যায়ভিত্তিক নোট',
    subEn: 'Complete Handnote',
    classBn: 'অষ্টম শ্রেণি',
    classEn: 'Class 8 Junior',
    guideTopBn: 'অষ্টম শ্রেণির পূর্ণাঙ্গ হ্যান্ডনোট',
    guideTopEn: 'Complete Class 8 Guide',
    bannerLabel: 'HANDNOTE',
    motif: 'science',
    theme: {
      bgTop: '#134E7A',
      bgMid: '#2183BA',
      bgBot: '#0E395B',
      ribbon: '#0A2842',
      accent: '#10B981',
      softGlow: '#A5F3FC',
      footerBg: '#0B2E4A',
    },
    featuresBn: [
      'চিত্রসহ বিজ্ঞানের সহজ ব্যাখ্যা',
      'মূল টপিকের কালার কোডেড নোট',
      'অধ্যায়ভিত্তিক সংক্ষিপ্ত প্রশ্ন',
      'গণিত অনুশীলনীর পূর্ণ সমাধান',
    ],
    featuresEn: [
      'Labeled Science Diagrams',
      'Color-Coded Key Notes',
      'Chapter Short Questions',
      'Solved Math Exercises',
    ],
  },
  'du-ka-unit-handnote': {
    titleBn: 'ঢাবি ক-ইউনিট',
    titleEn: 'DU KA-UNIT',
    subBn: 'ফিজিক্স ও কেমিস্ট্রি',
    subEn: 'Physics & Chem',
    classBn: 'বিশ্ববিদ্যালয় ভর্তি',
    classEn: 'University Admission',
    guideTopBn: 'ভর্তি প্রস্তুতির পূর্ণাঙ্গ সহায়িকা',
    guideTopEn: 'Admission Rapid Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'admission',
    theme: {
      bgTop: '#1B3480',
      bgMid: '#3154C4',
      bgBot: '#13245C',
      ribbon: '#0D1942',
      accent: '#E11D48',
      softGlow: '#BFDBFE',
      footerBg: '#0E1C4B',
    },
    featuresBn: [
      'ক্যালকুলেটর ছাড়া দ্রুত সমাধান',
      'জৈব রসায়নের রিঅ্যাকশন ম্যাপ',
      'ঢাবির লিখিত ও MCQ কৌশল',
      '১৫ বছরের ভর্তি প্রশ্ন সমাধান',
    ],
    featuresEn: [
      'Calculator-Free Math Tricks',
      'Organic Reaction Maps',
      'DU Written + MCQ Tips',
      '15-Year Solved Archive',
    ],
  },
  'ssc-bangla-first-paper': {
    titleBn: 'বাংলা ১ম পত্র',
    titleEn: 'BANGLA 1ST',
    subBn: 'গদ্য, পদ্য ও সহপাঠ',
    subEn: '1st Paper Guide',
    classBn: 'নবম-দশম শ্রেণি',
    classEn: 'Class 9–10 (SSC)',
    guideTopBn: 'SSC প্রস্তুতির পূর্ণাঙ্গ সহায়ক বই',
    guideTopEn: 'Complete SSC Prep Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'english',
    theme: {
      bgTop: '#1B4B9E',
      bgMid: '#2D7AE8',
      bgBot: '#15397A',
      ribbon: '#0E2859',
      accent: '#F97316',
      softGlow: '#BAE6FD',
      footerBg: '#102C66',
    },
    featuresBn: [
      'আলোচ্য বিষয়ের সহজ ব্যাখ্যা',
      'মূল টপিকের সামারি',
      'অধ্যায়ভিত্তিক CQ ও MCQ',
      'বোর্ড পরীক্ষার প্রশ্ন ও সমাধান',
    ],
    featuresEn: [
      'Easy Prose & Poem Notes',
      'Key Topic Summaries',
      'Chapter CQ & MCQ Bank',
      'All-Board Solutions',
    ],
  },
  'ssc-physics-chemistry-note': {
    titleBn: 'পদার্থ ও রসায়ন',
    titleEn: 'SSC SCIENCE',
    subBn: 'ফিজিক্স ও কেমিস্ট্রি',
    subEn: 'Physics & Chem',
    classBn: 'নবম-দশম শ্রেণি',
    classEn: 'Class 9–10 (SSC)',
    guideTopBn: 'SSC বিজ্ঞান বিভাগের হ্যান্ডনোট',
    guideTopEn: 'SSC Science Handnote',
    bannerLabel: 'HANDNOTE',
    motif: 'physics',
    theme: {
      bgTop: '#16428A',
      bgMid: '#266FD9',
      bgBot: '#113069',
      ribbon: '#0C214C',
      accent: '#0EA5E9',
      softGlow: '#93C5FD',
      footerBg: '#0E285C',
    },
    featuresBn: [
      'সূত্র ও বিক্রিয়ার সহজ ব্যাখ্যা',
      'রশ্মিচিত্র ও সার্কিট ডায়াগ্রাম',
      'অধ্যায়ভিত্তিক গাণিতিক সমাধান',
      'বোর্ড CQ ও MCQ ব্যাংক',
    ],
    featuresEn: [
      'Formulas & Reactions',
      'Ray & Circuit Diagrams',
      'Solved Chapter Math',
      'Board CQ & MCQ Bank',
    ],
  },
  'hsc-chemistry-master': {
    titleBn: 'রসায়ন মাস্টার',
    titleEn: 'CHEMISTRY',
    subBn: '১ম ও ২য় পত্র',
    subEn: '1st & 2nd Paper',
    classBn: 'একাদশ-দ্বাদশ শ্রেণি',
    classEn: 'Class 11–12 (HSC)',
    guideTopBn: 'HSC প্রস্তুতির পূর্ণাঙ্গ সহায়ক বই',
    guideTopEn: 'Complete HSC Prep Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'science',
    theme: {
      bgTop: '#144B7A',
      bgMid: '#247EC2',
      bgBot: '#0E375C',
      ribbon: '#092642',
      accent: '#10B981',
      softGlow: '#A5F3FC',
      footerBg: '#0B2D4D',
    },
    featuresBn: [
      'জৈব রসায়ন বিক্রিয়া ফ্লোচার্ট',
      'টাইট্রেশন ও pH অঙ্কের কৌশল',
      'অধ্যায়ভিত্তিক CQ ও MCQ',
      'বোর্ড পরীক্ষার প্রশ্ন ও সমাধান',
    ],
    featuresEn: [
      'Organic Reaction Flowcharts',
      'Titration & pH Shortcuts',
      'Chapter CQ & MCQ Bank',
      'Board Exam Solutions',
    ],
  },
  'hsc-higher-math-handnote': {
    titleBn: 'উচ্চতর গণিত',
    titleEn: 'HIGHER MATH',
    subBn: '১ম ও ২য় পত্র',
    subEn: '1st & 2nd Paper',
    classBn: 'একাদশ-দ্বাদশ শ্রেণি',
    classEn: 'Class 11–12 (HSC)',
    guideTopBn: 'HSC গণিতের পূর্ণাঙ্গ হ্যান্ডনোট',
    guideTopEn: 'HSC Math Handnote',
    bannerLabel: 'HANDNOTE',
    motif: 'math',
    theme: {
      bgTop: '#1F3B96',
      bgMid: '#3162D9',
      bgBot: '#162B70',
      ribbon: '#0E1E52',
      accent: '#F59E0B',
      softGlow: '#BFDBFE',
      footerBg: '#12225C',
    },
    featuresBn: [
      'ক্যালকুলাস ও কনিক্সের ব্যাখ্যা',
      'ম্যাট্রিক্স ও সরলরেখা শর্টকাট',
      'অধ্যায়ভিত্তিক সৃজনশীল সমাধান',
      'বোর্ড ও ভর্তি MCQ ব্যাংক',
    ],
    featuresEn: [
      'Calculus & Conics Notes',
      'Matrix & Line Shortcuts',
      'Step-by-Step CQ Proofs',
      'Board & Admission MCQs',
    ],
  },
  'class-8-bangla-english-note': {
    titleBn: 'বাংলা ও ইংরেজি',
    titleEn: 'BANGLA & ENG',
    subBn: 'ব্যাকরণ ও গ্রামার',
    subEn: 'Grammar Handnote',
    classBn: '৬ষ্ঠ–৮ম শ্রেণি (মাধ্যমিক)',
    classEn: 'Class 6–8 (Junior)',
    guideTopBn: 'জুনিয়র মাধ্যমিকের সহায়ক নোট',
    guideTopEn: 'Junior Secondary Guide',
    bannerLabel: 'HANDNOTE',
    motif: 'english',
    theme: {
      bgTop: '#1C4B8C',
      bgMid: '#2D78CC',
      bgBot: '#143769',
      ribbon: '#0D264B',
      accent: '#EC4899',
      softGlow: '#C7D2FE',
      footerBg: '#102D57',
    },
    featuresBn: [
      'বাংলা ব্যাকরণ ও সন্ধি-সমাস',
      'ইংরেজি টেন্স ও ভয়েস চার্ট',
      'প্যারাগ্রাফ ও রচনা কাঠামো',
      'অধ্যায়ভিত্তিক অনুশীলন কুইজ',
    ],
    featuresEn: [
      'Bangla Grammar Rules',
      'English Tense & Voice',
      'Guided Essay & Paragraph',
      'Chapter Practice Drills',
    ],
  },
  'primary-bangla-math-master': {
    titleBn: 'প্রাথমিক বাংলা ও গণিত',
    titleEn: 'PRIMARY STUDY',
    subBn: 'শ্রেণি ১ম – ৫ম',
    subEn: 'Class 1–5 Guide',
    classBn: 'প্রাথমিক শ্রেণি (১ম–৫ম)',
    classEn: 'Class 1–5 (Primary)',
    guideTopBn: 'প্রাথমিক ভিত্তির পূর্ণাঙ্গ বই',
    guideTopEn: 'Primary Foundation Book',
    bannerLabel: 'MASTER BOOK',
    motif: 'math',
    theme: {
      bgTop: '#1D529E',
      bgMid: '#3184E8',
      bgBot: '#143B73',
      ribbon: '#0E2A54',
      accent: '#F59E0B',
      softGlow: '#FEF08A',
      footerBg: '#103161',
    },
    featuresBn: [
      'যুক্তবর্ণ ও বিপরীত শব্দ চার্ট',
      'গ.সা.গু ও ল.সা.গু সহজ নিয়ম',
      'ভগ্নাংশ ও শতকরা কথার অঙ্ক',
      'বৃত্তি ও সমাপনী অনুশীলন',
    ],
    featuresEn: [
      'Bangla Reading & Words',
      'LCM & HCF Made Simple',
      'Fractions & Word Sums',
      'Primary Exam Practice',
    ],
  },
  'primary-english-science-note': {
    titleBn: 'ইংরেজি ও বিজ্ঞান',
    titleEn: 'ENG & SCIENCE',
    subBn: 'সহজ হ্যান্ডনোট',
    subEn: 'Primary Handnote',
    classBn: 'প্রাথমিক শ্রেণি (১ম–৫ম)',
    classEn: 'Class 1–5 (Primary)',
    guideTopBn: 'প্রাথমিক শিক্ষার্থীর সহজ নোট',
    guideTopEn: 'Primary Easy Handnote',
    bannerLabel: 'HANDNOTE',
    motif: 'science',
    theme: {
      bgTop: '#145882',
      bgMid: '#2489BF',
      bgBot: '#0F4061',
      ribbon: '#0A2D45',
      accent: '#10B981',
      softGlow: '#A5F3FC',
      footerBg: '#0C3450',
    },
    featuresBn: [
      'WH-Question তৈরির সহজ নিয়ম',
      'দৈনন্দিন ভোকাবুলারি ও বাক্য',
      'চিত্রসহ প্রাথমিক বিজ্ঞান পাঠ',
      'অধ্যায়ভিত্তিক মজার ওয়ার্কশিট',
    ],
    featuresEn: [
      'Easy WH-Question Rules',
      'Everyday Vocabulary Pack',
      'Visual Primary Science',
      'Fun Practice Worksheets',
    ],
  },
  'medical-biology-admission': {
    titleBn: 'মেডিকেল জীববিজ্ঞান',
    titleEn: 'MEDICAL BIO',
    subBn: 'উদ্ভিদ ও প্রাণিবিজ্ঞান',
    subEn: 'Admission Master',
    classBn: 'বিশ্ববিদ্যালয় ও মেডিকেল ভর্তি',
    classEn: 'University Admission',
    guideTopBn: 'মেডিকেল ও ভার্সিটি ভর্তি বই',
    guideTopEn: 'Medical & Varsity Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'admission',
    theme: {
      bgTop: '#1B3A8C',
      bgMid: '#2E62D6',
      bgBot: '#132966',
      ribbon: '#0D1E4D',
      accent: '#E11D48',
      softGlow: '#FCE7F3',
      footerBg: '#0F2257',
    },
    featuresBn: [
      'মূল বইয়ের লাইন বাই লাইন তথ্য',
      'বৈজ্ঞানিক নাম ও শর্ট নেমোনিক',
      'জিনতত্ত্ব ও রক্তের অঙ্কের কৌশল',
      '১৫ বছরের মেডিকেল প্রশ্ন সমাধান',
    ],
    featuresEn: [
      'Line-by-Line Key Highlights',
      'High-Yield Mnemonic Charts',
      'Genetics & Physiology Keys',
      '15-Year Medical Archive',
    ],
  },
  'gst-admission-question-bank': {
    titleBn: 'GST ও ভার্সিটি ব্যাংক',
    titleEn: 'GST VARSITY',
    subBn: 'গণিত ও ইংরেজি',
    subEn: 'Admission Archive',
    classBn: 'বিশ্ববিদ্যালয় ভর্তি',
    classEn: 'University Admission',
    guideTopBn: 'গুচ্ছ ও ঢাবি ভর্তি প্রশ্নব্যাংক',
    guideTopEn: 'GST & DU Question Bank',
    bannerLabel: 'MASTER BOOK',
    motif: 'admission',
    theme: {
      bgTop: '#1D337D',
      bgMid: '#3154BA',
      bgBot: '#14245C',
      ribbon: '#0E1942',
      accent: '#F97316',
      softGlow: '#DBEAFE',
      footerBg: '#101D4D',
    },
    featuresBn: [
      'ক্যালকুলেটর ছাড়া গণিত শর্টকাট',
      'Preposition ও Analogy ব্যাংক',
      'রাবি, জাবি ও চবি প্রশ্ন সমাধান',
      '১০ বছরের GST মডেল সেট',
    ],
    featuresEn: [
      'No-Calculator Math Hacks',
      'Preposition & Analogy Pack',
      'RU, JU & CU Solved Sets',
      '10-Year GST Archive',
    ],
  },
  'bank-job-math-english': {
    titleBn: 'ব্যাংক ও NTRCA',
    titleEn: 'BANK & JOB',
    subBn: 'ম্যাথ ও ইংরেজি',
    subEn: 'Job Prep Digest',
    classBn: 'বিসিএস ও সরকারি চাকরি',
    classEn: 'BCS & Govt Jobs',
    guideTopBn: 'ব্যাংক জব প্রস্তুতির সহায়ক',
    guideTopEn: 'Bank & NTRCA Digest',
    bannerLabel: 'MASTER BOOK',
    motif: 'bcs',
    theme: {
      bgTop: '#10496B',
      bgMid: '#1D78AA',
      bgBot: '#0B334D',
      ribbon: '#082438',
      accent: '#F59E0B',
      softGlow: '#7DD3FC',
      footerBg: '#09283D',
    },
    featuresBn: [
      'ব্যাংক ম্যাথের শর্টকাট ফর্মুলা',
      'Focus Writing ও অনুবাদ গাইড',
      'NTRCA প্রিলি ও লিখিত প্যাক',
      'BB AD ও কম্বাইন্ড ব্যাংক প্রশ্ন',
    ],
    featuresEn: [
      'Quantitative Math Tricks',
      'Focus Writing & Translation',
      'NTRCA Prelim & Written',
      'BB AD Solved Questions',
    ],
  },
  'govt-job-gk-bangla': {
    titleBn: 'বাংলা ও সাধারণ জ্ঞান',
    titleEn: 'BANGLA & GK',
    subBn: 'চাকরি র‍্যাপিড ডাইজেস্ট',
    subEn: 'Govt Job Handbook',
    classBn: 'বিসিএস ও সরকারি চাকরি',
    classEn: 'BCS & Govt Jobs',
    guideTopBn: 'সরকারি চাকরির র‍্যাপিড ডাইজেস্ট',
    guideTopEn: 'Govt Job GK Handbook',
    bannerLabel: 'HANDBOOK',
    motif: 'bcs',
    theme: {
      bgTop: '#13436E',
      bgMid: '#216FA8',
      bgBot: '#0D2F4F',
      ribbon: '#092138',
      accent: '#10B981',
      softGlow: '#A5F3FC',
      footerBg: '#0A2540',
    },
    featuresBn: [
      'বাংলা সাহিত্য ও বানান শুদ্ধি',
      'মুক্তিযুদ্ধ ও সংবিধান সামারি',
      'আন্তর্জাতিক সংস্থা ও সদর দপ্তর',
      'প্রাইমারি ও মন্ত্রণালয় প্রশ্ন ব্যাংক',
    ],
    featuresEn: [
      'Bangla Literature & Rules',
      'Liberation War & Charter',
      'Global Affairs & Agencies',
      'Primary & Ministry Bank',
    ],
  },
};

function buildStarburstPoints(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  spikes: number,
): string {
  const pts: string[] = [];
  const step = Math.PI / spikes;
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const STARBURST_OUTER = buildStarburstPoints(242, 244, 27, 21.5, 14);
const STARBURST_INNER = buildStarburstPoints(242, 244, 23.5, 19.5, 14);

export const EbookCover: React.FC<EbookCoverProps> = ({ product, className = '' }) => {
  const { lang } = useLanguage();
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const config: CoverConfig = COVER_CONFIGS[product.id] ?? {
    titleBn: product.title,
    titleEn: product.title.toUpperCase(),
    subBn: product.type,
    subEn: product.type,
    classBn: product.classLabel,
    classEn: product.classLabel,
    guideTopBn: 'প্রস্তুতির পূর্ণাঙ্গ সহায়ক বই',
    guideTopEn: 'Complete Prep Guide',
    bannerLabel: 'MASTER BOOK',
    motif: 'physics',
    theme: {
      bgTop: '#163D8C',
      bgMid: '#2872E5',
      bgBot: '#112E6B',
      ribbon: '#0D2354',
      accent: '#F97316',
      softGlow: '#93C5FD',
      footerBg: '#0E275E',
    },
    featuresBn: [
      'আলোচ্য বিষয়ের সহজ ব্যাখ্যা',
      'মূল টপিকের সামারি',
      'অধ্যায়ভিত্তিক CQ ও MCQ',
      'পরীক্ষার প্রশ্ন ও সমাধান',
    ],
    featuresEn: [
      'Clear Topic Explanations',
      'Key Concept Summaries',
      'Chapter CQ & MCQ Bank',
      'Solved Exam Questions',
    ],
  };

  const title = lang === 'BN' ? config.titleBn : config.titleEn;
  const subLabel = lang === 'BN' ? config.subBn : config.subEn;
  const classText = lang === 'BN' ? config.classBn : config.classEn;
  const guideTop = lang === 'BN' ? config.guideTopBn : config.guideTopEn;
  const features = lang === 'BN' ? config.featuresBn : config.featuresEn;

  const subPillWidth = Math.min(138, Math.max(82, subLabel.length * 6.8 + 22));
  const titleFontSize = title.length > 13 ? 21 : title.length > 10 ? 23 : 26;

  return (
    <svg
      viewBox="0 0 300 400"
      role="img"
      aria-label={`${product.title} — ${config.bannerLabel}`}
      className={`w-full h-full block select-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={config.theme.bgTop} />
          <stop offset="48%" stopColor={config.theme.bgMid} />
          <stop offset="100%" stopColor={config.theme.bgBot} />
        </linearGradient>

        <radialGradient id={`glow-${uid}`} cx="38%" cy="44%" r="48%">
          <stop offset="0%" stopColor={config.theme.softGlow} stopOpacity="0.65" />
          <stop offset="60%" stopColor={config.theme.bgMid} stopOpacity="0.18" />
          <stop offset="100%" stopColor={config.theme.bgMid} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`sceneSky-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#EFF6FF" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>

        <linearGradient id={`starGrad-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        <clipPath id={`sceneClip-${uid}`}>
          <rect x="16" y="124" width="152" height="106" rx="14" />
        </clipPath>

        <pattern
          id={`dots-${uid}`}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="0.9" fill="#FFFFFF" fillOpacity="0.09" />
        </pattern>
      </defs>

      {/* Base Cover Canvas */}
      <rect x="0" y="0" width="300" height="400" fill={`url(#bg-${uid})`} />
      <rect x="0" y="0" width="300" height="400" fill={`url(#dots-${uid})`} />
      <circle cx="112" cy="176" r="130" fill={`url(#glow-${uid})`} />

      {/* Subtle decorative wave curves */}
      <path
        d="M -10 118 Q 120 75 310 128 L 310 245 Q 150 280 -10 225 Z"
        fill="#FFFFFF"
        fillOpacity="0.06"
      />

      {/* Top-Left Diagonal Edition Ribbon */}
      <g>
        <polygon points="0,56 56,0 78,0 0,78" fill={config.theme.ribbon} />
        <line
          x1="0"
          y1="56"
          x2="56"
          y2="0"
          stroke="#93C5FD"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        <line
          x1="0"
          y1="78"
          x2="78"
          y2="0"
          stroke="#93C5FD"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        <text
          x="33"
          y="35"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7.6"
          fontWeight="700"
          transform="rotate(-45 33 33)"
        >
          {lang === 'BN' ? '২০২৬ সংস্করণ' : '2026 EDITION'}
        </text>
      </g>

      {/* Top NCTB Curriculum Caption */}
      <text x="64" y="17" fill="#E2EEFF" fontSize="5.9" fontWeight="500">
        {lang === 'BN'
          ? 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB) কর্তৃক'
          : 'Structured per National Curriculum (NCTB)'}
      </text>
      <text x="58" y="25" fill="#E2EEFF" fontSize="5.9" fontWeight="500">
        {lang === 'BN'
          ? 'প্রণীত প্রশ্নকাঠামো ও মানবণ্টনের আলোকে রচিত'
          : '& updated board examination syllabus'}
      </text>

      {/* Top-Right Brand Tab (Expose) */}
      <g>
        <path
          d="M 208 0 H 284 V 33 Q 284 44 273 44 H 219 Q 208 44 208 33 Z"
          fill="#FFFFFF"
        />
        {/* Graduation Cap Mark */}
        <rect x="215" y="9" width="18" height="18" rx="4.5" fill="#1E2557" />
        <path
          d="M 224 13.5 L 230.5 16.5 L 224 19.5 L 217.5 16.5 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 220 18 V 21.5 C 220 22.8 228 22.8 228 21.5 V 18"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
        <text
          x="237"
          y="22.5"
          fill="#1E2557"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="-0.3"
        >
          Expose
        </text>
        <text
          x="246"
          y="36"
          textAnchor="middle"
          fill="#C02080"
          fontSize="5.6"
          fontWeight="800"
          letterSpacing="0.8"
        >
          MASTER SERIES
        </text>
      </g>

      {/* Verified Edition Stamp Seal */}
      <g opacity="0.92">
        <circle
          cx="266"
          cy="76"
          r="17"
          fill="#FFFFFF"
          fillOpacity="0.16"
          stroke="#DBEAFE"
          strokeWidth="1"
        />
        <circle
          cx="266"
          cy="76"
          r="13"
          fill="none"
          stroke="#DBEAFE"
          strokeDasharray="1.8 1.8"
          strokeWidth="0.9"
        />
        <text
          x="266"
          y="75"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="7"
          fontWeight="800"
        >
          EXP
        </text>
        <text
          x="266"
          y="83"
          textAnchor="middle"
          fill="#DBEAFE"
          fontSize="4.8"
          fontWeight="700"
        >
          2026
        </text>
      </g>

      {/* Main Subject Title & Sub-Badge */}
      <text
        x="18"
        y="80"
        fill="#FFFFFF"
        fontSize={titleFontSize}
        fontWeight="800"
        letterSpacing="-0.2"
      >
        {title}
      </text>

      <rect
        x="18"
        y="91"
        width={subPillWidth}
        height="21"
        rx="5"
        fill="#FFFFFF"
      />
      <text
        x={18 + subPillWidth / 2}
        y="105"
        textAnchor="middle"
        fill={config.theme.bgTop}
        fontSize="10.2"
        fontWeight="800"
      >
        {subLabel}
      </text>

      {/* Central Illustrated Study Window */}
      <g clipPath={`url(#sceneClip-${uid})`}>
        <rect
          x="16"
          y="124"
          width="152"
          height="106"
          fill={`url(#sceneSky-${uid})`}
        />
        {/* Sunlit Classroom Window Rays */}
        <polygon
          points="16,124 85,124 128,230 16,230"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
        <rect
          x="22"
          y="130"
          width="36"
          height="46"
          rx="3"
          fill="#BAE6FD"
          fillOpacity="0.55"
          stroke="#93C5FD"
          strokeWidth="1"
        />
        <line x1="40" y1="130" x2="40" y2="176" stroke="#EFF6FF" strokeWidth="1" />
        <line x1="22" y1="153" x2="58" y2="153" stroke="#EFF6FF" strokeWidth="1" />

        {/* Bookshelf Silhouette on Right */}
        <rect x="130" y="132" width="32" height="58" rx="2" fill="#CBD5E1" fillOpacity="0.55" />
        <rect x="134" y="146" width="24" height="3" fill="#94A3B8" />
        <rect x="134" y="166" width="24" height="3" fill="#94A3B8" />
        <rect x="136" y="136" width="5" height="10" fill="#3B82F6" rx="1" />
        <rect x="142" y="138" width="5" height="8" fill="#F59E0B" rx="1" />
        <rect x="148" y="135" width="5" height="11" fill="#10B981" rx="1" />

        {/* Two Focused Students at Desk */}
        {/* Student 1 (Left - Girl) */}
        <path d="M 38 206 C 38 188 74 188 74 206 Z" fill="#FFFFFF" />
        <path d="M 43 193 L 56 206 L 69 193" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
        <circle cx="56" cy="174" r="12" fill="#F3C6A5" />
        <path
          d="M 44 173 C 44 160 68 160 68 173 C 66 167 47 167 44 173 Z"
          fill="#1E293B"
        />
        <rect x="43" y="174" width="3.5" height="18" rx="1.7" fill="#1E293B" />
        <circle cx="53" cy="174" r="1.2" fill="#0F172A" />
        <circle cx="60" cy="174" r="1.2" fill="#0F172A" />

        {/* Student 2 (Right - Boy) */}
        <path d="M 90 206 C 90 186 130 186 130 206 Z" fill="#BFDBFE" />
        <path d="M 103 190 L 110 201 L 117 190" fill="#EFF6FF" />
        <circle cx="110" cy="171" r="12.5" fill="#EDB994" />
        <path
          d="M 97 170 C 97 156 123 156 123 170 C 120 163 101 163 97 170 Z"
          fill="#0F172A"
        />
        <circle cx="106.5" cy="171" r="1.2" fill="#0F172A" />
        <circle cx="114" cy="171" r="1.2" fill="#0F172A" />

        {/* Wooden Study Desk & Open Books */}
        <rect x="16" y="203" width="152" height="27" fill="#D97706" />
        <rect x="16" y="203" width="152" height="4" fill="#F59E0B" />
        {/* Open Book 1 */}
        <polygon points="34,205 56,202 56,214 34,217" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
        <polygon points="56,202 78,205 78,217 56,214" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.6" />
        {/* Open Book 2 */}
        <polygon points="90,205 114,202 114,214 90,217" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="0.6" />
        <polygon points="114,202 138,205 138,217 114,214" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="0.6" />

        {/* Subject Floating Crest in Upper Corner of Window */}
        <g transform="translate(132, 134)">
          <circle cx="18" cy="18" r="15" fill="#FFFFFF" fillOpacity="0.95" stroke={config.theme.bgMid} strokeWidth="1.2" />
          {config.motif === 'physics' && (
            <g stroke="#2540C8" strokeWidth="1.2" fill="none">
              <ellipse cx="18" cy="18" rx="9" ry="3.8" transform="rotate(35 18 18)" />
              <ellipse cx="18" cy="18" rx="9" ry="3.8" transform="rotate(-35 18 18)" />
              <circle cx="18" cy="18" r="2.2" fill={config.theme.accent} stroke="none" />
            </g>
          )}
          {config.motif === 'math' && (
            <g stroke="#2540C8" strokeWidth="1.3" fill="none">
              <polygon points="10,24 25,24 25,11" fill="#DBEAFE" />
              <text x="14" y="19" fill={config.theme.accent} stroke="none" fontSize="9" fontWeight="800">
                π
              </text>
            </g>
          )}
          {config.motif === 'bcs' && (
            <g fill="#2540C8">
              <rect x="10" y="19" width="16" height="5" rx="1" />
              <polygon points="18,10 11,18 25,18" fill={config.theme.accent} />
            </g>
          )}
          {config.motif === 'english' && (
            <text x="18" y="21.5" textAnchor="middle" fill="#2540C8" fontSize="10" fontWeight="900">
              A–Z
            </text>
          )}
          {config.motif === 'science' && (
            <g stroke="#2540C8" strokeWidth="1.3" fill="none">
              <path d="M 15 10 H 21 M 16 10 V 15 L 11 24 H 25 L 20 15 V 10" fill="#CCFBF1" />
            </g>
          )}
          {config.motif === 'admission' && (
            <g fill="#2540C8">
              <path d="M 10 23 V 17 C 10 12 26 12 26 17 V 23 Z" fill="#FCE7F3" stroke="#C02080" strokeWidth="1.2" />
              <polygon points="18,9 21,13 15,13" fill="#2540C8" />
            </g>
          )}
        </g>
      </g>
      <rect
        x="16"
        y="124"
        width="152"
        height="106"
        rx="14"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="1.4"
      />

      {/* Right Feature Checklist Stack */}
      <text
        x="284"
        y="120"
        textAnchor="end"
        fill="#FFFFFF"
        fontSize="7"
        fontWeight="700"
      >
        {guideTop}
      </text>

      {features.slice(0, 4).map((feat, idx) => {
        const y = 126 + idx * 22;
        return (
          <g key={feat}>
            <rect
              x="174"
              y={y}
              width="112"
              height="17.5"
              rx="3.5"
              fill="#FFFFFF"
            />
            <rect
              x="269"
              y={y}
              width="17"
              height="17.5"
              rx="3"
              fill={config.theme.accent}
            />
            {/* Simple Crisp White Check/Dot Glyph inside Orange/Accent Square */}
            <path
              d={`M 274 ${y + 9} L 276.8 ${y + 11.8} L 281.8 ${y + 6.3}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="179"
              y={y + 11.5}
              fill="#153270"
              fontSize="6.4"
              fontWeight="700"
            >
              {feat}
            </text>
          </g>
        );
      })}

      {/* Class Name White Banner */}
      <rect x="18" y="236" width="194" height="28" rx="6" fill="#FFFFFF" />
      <text
        x="115"
        y="254.5"
        textAnchor="middle"
        fill={config.theme.bgTop}
        fontSize={classText.length > 18 ? '11.5' : '13'}
        fontWeight="800"
      >
        {classText}
      </text>

      {/* Golden Starburst A+ Seal */}
      <g>
        <polygon points={STARBURST_OUTER} fill="#DC2626" />
        <polygon points={STARBURST_INNER} fill={`url(#starGrad-${uid})`} />
        <text
          x="242"
          y="245"
          textAnchor="middle"
          fill="#111827"
          fontSize="16"
          fontWeight="900"
        >
          A+
        </text>
        <text
          x="242"
          y="255"
          textAnchor="middle"
          fill="#111827"
          fontSize="6.2"
          fontWeight="800"
        >
          {lang === 'BN' ? 'নিশ্চিত' : 'SURE'}
        </text>
        <text
          x="242"
          y="262"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="5"
          fontWeight="900"
        >
          ★ ★ ★
        </text>
      </g>

      {/* Bold Framed MASTER BOOK / HANDNOTE Box */}
      <rect
        x="18"
        y="270"
        width="264"
        height="34"
        rx="6"
        fill="#FFFFFF"
        fillOpacity="0.08"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />
      <text
        x="150"
        y="295"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="23.5"
        fontWeight="900"
        letterSpacing="1.2"
      >
        {config.bannerLabel}
      </text>

      {/* Bottom 3-Step MAP -> MASTER -> APPLY -> PROVE Chevron Bar */}
      <g>
        <rect x="18" y="311" width="42" height="33" rx="5" fill="#FACC15" />
        <circle cx="39" cy="325.5" r="10.5" fill="#111827" />
        <text
          x="39"
          y="328"
          textAnchor="middle"
          fill="#FACC15"
          fontSize="6.5"
          fontWeight="900"
        >
          MAP
        </text>
        <rect x="35.5" y="336.5" width="7" height="3" rx="1" fill="#111827" />

        {[
          {
            x: 63,
            head: 'MASTER',
            l1: lang === 'BN' ? 'মূল বইয়ের' : 'Core Concept',
            l2: lang === 'BN' ? 'সহজ ব্যাখ্যা' : 'Explanations',
          },
          {
            x: 137,
            head: 'APPLY',
            l1: lang === 'BN' ? 'টপিকভিত্তিক' : 'Topic-Wise',
            l2: lang === 'BN' ? 'MCQ ও সমাধান' : 'MCQ Practice',
          },
          {
            x: 211,
            head: 'PROVE',
            l1: lang === 'BN' ? 'সব অধ্যায়ের' : 'Full Chapter',
            l2: lang === 'BN' ? 'CQ ও মডেল টেস্ট' : 'Model Tests',
          },
        ].map((step) => (
          <g key={step.head}>
            <polygon
              points={`${step.x},311 ${step.x + 63},311 ${step.x + 71},327.5 ${step.x + 63},344 ${step.x},344 ${step.x + 6},327.5`}
              fill="#FFFFFF"
            />
            <text
              x={step.x + 36}
              y="321.5"
              textAnchor="middle"
              fill={config.theme.bgTop}
              fontSize="7.4"
              fontWeight="900"
            >
              {step.head}
            </text>
            <text
              x={step.x + 36}
              y="330.5"
              textAnchor="middle"
              fill="#334155"
              fontSize="5.2"
              fontWeight="600"
            >
              {step.l1}
            </text>
            <text
              x={step.x + 36}
              y="337.8"
              textAnchor="middle"
              fill="#334155"
              fontSize="5.2"
              fontWeight="600"
            >
              {step.l2}
            </text>
          </g>
        ))}
      </g>

      {/* Bottom Tagline */}
      <text
        x="150"
        y="355.5"
        textAnchor="middle"
        fill="#E2EEFF"
        fontSize="6"
        fontWeight="600"
      >
        {lang === 'BN'
          ? 'প্রতিটি অধ্যায়ের সাথে রয়েছে অতিরিক্ত নোটস, প্র্যাকটিস ও সল্যুশন!'
          : 'Includes chapter-end extra notes, worksheets & solved answers!'}
      </text>

      {/* Bottom Dark Navy Brand Footer */}
      <rect x="0" y="363" width="300" height="37" fill={config.theme.footerBg} />
      <text
        x="150"
        y="374.5"
        textAnchor="middle"
        fill="#BFDBFE"
        fontSize="5.4"
        fontWeight="500"
      >
        {lang === 'BN'
          ? 'যেকোনো প্রয়োজনে (২৪/৭) ভিজিট করো'
          : 'Available 24/7 for Instant PDF Download'}
      </text>
      <rect
        x="72"
        y="378.5"
        width="156"
        height="15"
        rx="7.5"
        fill="#FFFFFF"
        fillOpacity="0.06"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="0.9"
      />
      <text
        x="150"
        y="388.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="800"
        letterSpacing="0.5"
      >
        EXPOSE.EDU.BD | ONLINE STORE
      </text>
    </svg>
  );
};
