export type PageId =
  | 'home'
  | 'ebooks'
  | 'ebook-details'
  | 'bundle-details'
  | 'academic'
  | 'admission'
  | 'jobs'
  | 'model-test'
  | 'free-resources'
  | 'contact'
  | 'elementor-export';

export type CategoryKey =
  | 'all'
  | 'primary'
  | 'school'
  | 'college'
  | 'university'
  | 'job-prep';

export interface CategoryItem {
  id: Exclude<CategoryKey, 'all'>;
  title: string;
  subtitle: string;
  bgClass: string;
  iconColorClass: string;
  iconName: 'primary' | 'school' | 'college' | 'university' | 'job';
}

export interface ProductPreviewPage {
  pageNumber: number;
  chapterTag: string;
  heading: string;
  content: string[];
  highlightTitle: string;
  highlightBody: string;
}

export interface ProductItem {
  id: string;
  title: string;
  type: 'Ebook' | 'Handnote' | 'Handbook' | 'PDF Bundle';
  category: Exclude<CategoryKey, 'all'>;
  classLabel: string;
  price: number;
  originalPrice: number;
  pages: number;
  fileSize: string;
  image: string;
  accentBg: string;
  author: string;
  description: string;
  chapters: string[];
  previewPages: ProductPreviewPage[];
  featured?: boolean;
  rating: number;
  reviewCount: number;
  popularityRank: number;
}

export interface NoteBundleItem {
  id: string;
  titleBn: string;
  titleEn: string;
  subtitleBn: string;
  subtitleEn: string;
  category: Exclude<CategoryKey, 'all'>;
  levelLabelBn: string;
  levelLabelEn: string;
  author: string;
  bundlePrice: number;
  originalTotalPrice: number;
  includedProductIds: string[];
  bonusNotesBn: string[];
  bonusNotesEn: string[];
  descriptionBn: string;
  descriptionEn: string;
  rating: number;
  reviewCount: number;
  popular?: boolean;
}

export interface CheckoutBundle {
  id: string;
  title: string;
  subtitle: string;
  products: ProductItem[];
  bundlePrice: number;
  originalTotalPrice: number;
  bonusItems?: string[];
  isCustom?: boolean;
}

export interface CircularItem {
  id: string;
  kind: 'job' | 'admission';
  title: string;
  organization: string;
  date: string;
  deadline: string;
  vacancies: string;
  location: string;
  salaryOrSeats: string;
  qualification: string;
  category: string;
  summary: string;
  applyUrl: string;
  isUserPosted?: boolean;
}

export interface FreeResourceItem {
  id: string;
  title: string;
  category: string;
  classLabel: string;
  format: string;
  size: string;
  downloads: number;
  summary: string;
  contentPreview: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModelTestSet {
  id: string;
  categoryTag: 'ssc-hsc' | 'admission' | 'job-prep' | 'english-gk';
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalMarks: number;
  questions: QuizQuestion[];
}

export const HERO_STUDENT_IMAGE = '/src/assets/images/hero_banner_clean_1795801716209.jpg';
export const EBOOK_HERO_IMAGE = '/src/assets/images/ebook_hero_student_1795848772296.jpg';

export interface MembershipConfig {
  enabled: boolean;
  monthlyPrice: number | null;
  annualPrice: number | null;
  currencySymbol: string;
}

export const MEMBERSHIP_CONFIG: MembershipConfig = {
  enabled: true,
  monthlyPrice: null,
  annualPrice: null,
  currencySymbol: '৳',
};

export type CircularStatus = 'active' | 'upcoming' | 'expired';

function parseDisplayDate(raw: string): Date | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase().includes('open')) return null;
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function getCircularStatus(
  item: CircularItem,
  referenceDate: Date = new Date(),
): CircularStatus {
  const todayStart = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
  );

  const deadlineDate = parseDisplayDate(item.deadline);
  if (deadlineDate) {
    const deadlineEnd = new Date(
      deadlineDate.getFullYear(),
      deadlineDate.getMonth(),
      deadlineDate.getDate(),
      23,
      59,
      59,
      999,
    );
    if (deadlineEnd.getTime() < todayStart.getTime()) {
      return 'expired';
    }
  }

  const publishedDate = parseDisplayDate(item.date);
  if (publishedDate) {
    const todayEnd = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth(),
      referenceDate.getDate(),
      23,
      59,
      59,
      999,
    );
    if (publishedDate.getTime() > todayEnd.getTime()) {
      return 'upcoming';
    }
  }

  return 'active';
}

export function getCircularSourceHost(applyUrl: string): string {
  try {
    const url = new URL(applyUrl);
    return url.hostname.replace(/^www\./, '');
  } catch {
    return applyUrl;
  }
}

export function sortCircularsByRecency(
  items: CircularItem[],
  referenceDate: Date = new Date(),
): CircularItem[] {
  const statusRank: Record<CircularStatus, number> = {
    active: 0,
    upcoming: 1,
    expired: 2,
  };

  return [...items].sort((a, b) => {
    const sa = getCircularStatus(a, referenceDate);
    const sb = getCircularStatus(b, referenceDate);
    if (statusRank[sa] !== statusRank[sb]) {
      return statusRank[sa] - statusRank[sb];
    }
    const da = parseDisplayDate(a.date)?.getTime() ?? 0;
    const db = parseDisplayDate(b.date)?.getTime() ?? 0;
    return db - da;
  });
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'primary',
    title: 'Primary',
    subtitle: 'Class 1–5',
    bgClass: 'bg-[#FFFBEB]',
    iconColorClass: 'text-[#D97706]',
    iconName: 'primary',
  },
  {
    id: 'school',
    title: 'Secondary',
    subtitle: 'Class 6–10',
    bgClass: 'bg-[#EFF6FF]',
    iconColorClass: 'text-[#2563EB]',
    iconName: 'school',
  },
  {
    id: 'college',
    title: 'College',
    subtitle: 'HSC',
    bgClass: 'bg-[#F0FDF4]',
    iconColorClass: 'text-[#16A34A]',
    iconName: 'college',
  },
  {
    id: 'university',
    title: 'University',
    subtitle: 'Admission',
    bgClass: 'bg-[#F5F3FF]',
    iconColorClass: 'text-[#7C3AED]',
    iconName: 'university',
  },
  {
    id: 'job-prep',
    title: 'Job',
    subtitle: 'Preparation',
    bgClass: 'bg-[#F0FDFA]',
    iconColorClass: 'text-[#0D9488]',
    iconName: 'job',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'hsc-physics-master',
    title: 'HSC Physics Master',
    type: 'Ebook',
    category: 'college',
    classLabel: 'Class 11–12 (HSC)',
    price: 149,
    originalPrice: 199,
    pages: 284,
    fileSize: '18.4 MB',
    image: '/src/assets/images/book_hsc_physics_1795796452830.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Academic Team',
    description:
      'Complete chapter-by-chapter HSC Physics 1st & 2nd paper handnotes with vector diagrams, board CQ solutions, and MCQ shortcuts.',
    chapters: [
      'Ch 1–3: Vector, Dynamics & Newtonian Mechanics',
      'Ch 4–6: Work, Energy, Gravitation & Properties of Matter',
      'Ch 7–10: Thermodynamics, Optics & Modern Physics',
      'Board CQ & Admission Formula Bank (2018–2025)',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Chapter 2: Vectors',
        heading: 'Vector Addition & Resultant Direction',
        content: [
          'When two vectors P and Q act at an angle α, their resultant vector R forms a diagonal of the parallelogram.',
          'Special cases used repeatedly in HSC Board MCQs: when α = 0°, Rmax = P + Q; when α = 180°, Rmin = |P - Q|; when α = 90°, R = √(P² + Q²).',
        ],
        highlightTitle: 'Core Resultant Formula',
        highlightBody: 'R = √(P² + Q² + 2PQ cos α)   |   tan θ = (Q sin α) / (P + Q cos α)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Chapter 3: Dynamics',
        heading: 'Projectile Motion — Time of Flight & Maximum Range',
        content: [
          'A projectile launched with initial velocity v₀ at angle θ₀ moves under constant downward gravitational acceleration g = 9.8 m/s².',
          'At maximum height H, the vertical component of velocity becomes zero (vy = 0), while horizontal velocity remains constant (v₀ cos θ₀).',
        ],
        highlightTitle: 'Board Exam Shortcut Sheet',
        highlightBody: 'T = (2v₀ sin θ₀)/g   ·   H = (v₀² sin² θ₀)/(2g)   ·   R = (v₀² sin 2θ₀)/g  (Max R at θ₀ = 45°)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Board CQ Solved Example',
        heading: 'Worked Creative Question (Dhaka Board Pattern)',
        content: [
          'Problem: A boat crosses a 600 m wide river flowing at 3 m/s. The boatman rows at 5 m/s perpendicular to the current.',
          'Step 1: Time to cross = width / vertical velocity = 600 / 5 = 120 seconds. Step 2: Downstream drift = v_river × t = 3 × 120 = 360 m.',
        ],
        highlightTitle: 'Key Tip for 4/4 Marks in CQ',
        highlightBody: 'To reach directly opposite on the other bank, row upstream at cos α = -u / v (requires v > u).',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice MCQ & Answer',
        heading: 'High-Yield Chapter Assessment',
        content: [
          'Q: Two equal forces of 10 N act at an angle of 120°. What is the magnitude of their resultant force?',
          'Solution: Since α = 120° and P = Q = 10 N, cos 120° = -0.5. Therefore R = √(100 + 100 - 100) = 10 N.',
        ],
        highlightTitle: 'Unlock Full 284-Page PDF',
        highlightBody: 'Includes all 10 chapters of 1st & 2nd paper, 450+ solved MCQs, and 2018–2025 board CQ solutions.',
      },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 248,
    popularityRank: 1,
  },
  {
    id: 'bcs-preparation-guide',
    title: 'BCS Preparation Guide',
    type: 'Ebook',
    category: 'job-prep',
    classLabel: 'BCS & Govt Jobs',
    price: 199,
    originalPrice: 299,
    pages: 412,
    fileSize: '26.2 MB',
    image: '/src/assets/images/book_bcs_guide_1795796453919.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Career & Cadre Cell',
    description:
      'Structured preliminary and written digest covering Bangla, English, Bangladesh & International Affairs, Mental Ability, and General Science.',
    chapters: [
      'Section A: Bangla Language & Literature Digest',
      'Section B: English Grammar, Vocabulary & Analogy',
      'Section C: Bangladesh Affairs & Liberation War Timeline',
      'Section D: 10 Full BCS Preliminary Solved Papers',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Section A: Bangla Literature',
        heading: 'প্রাচীন ও মধ্যযুগের বাংলা সাহিত্য — দ্রুত রিভিশন',
        content: [
          'চর্যাপদ বাংলা সাহিত্যের আদি নিদর্শন। ১৯০৭ সালে হরপ্রসাদ শাস্ত্রী নেপালের রাজদরবারের গ্রন্থাগার থেকে এটি আবিষ্কার করেন।',
          'মোট সাড়ে ৪৬টি পদ পাওয়া গেছে; সর্বাধিক পদ রচনা করেন কাহ্নপা (১৩টি) এবং আদি কবি হিসেবে স্বীকৃত লুইপা।',
        ],
        highlightTitle: 'BPSC Preliminary Must-Know',
        highlightBody: 'চর্যাপদের ভাষা: সান্ধ্য ভাষা (আলো-আঁধারি)  |  সম্পাদিত গ্রন্থ প্রকাশ: ১৯১৬ (বঙ্গীয় সাহিত্য পরিষদ)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Section B: English Grammar',
        heading: 'Subjunctive & Parallelism Rules for BCS',
        content: [
          'Verbs like suggest, insist, demand, recommend, and require followed by "that" take the base form of the verb (bare infinitive).',
          'Example: "The committee recommended that the candidate submit (NOT submits) the revised dossier immediately."',
        ],
        highlightTitle: 'Memory Anchor',
        highlightBody: 'It is imperative / essential / vital that + Subject + Base Verb (even for 3rd person singular or past context).',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Section C: Bangladesh Affairs',
        heading: 'Constitution of Bangladesh — Key Articles',
        content: [
          'The Constitution of the People’s Republic of Bangladesh came into effect on 16 December 1972 with 11 Parts and 153 Articles.',
          'Fundamental Rights are enshrined in Part III (Articles 26–47A), ensuring equality before law (Art. 27) and freedom of speech (Art. 39).',
        ],
        highlightTitle: 'High-Frequency Exam Articles',
        highlightBody: 'Art. 7: Supremacy of Constitution  ·  Art. 21: Duties of Citizens  ·  Art. 77: Ombudsman  ·  Art. 137: BPSC',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Mental Ability & Math',
        heading: 'Calendar & Clock Angle Shortcut',
        content: [
          'To find the angle between the hour and minute hand at H hours and M minutes, use the universal absolute formula.',
          'Practice: At 4:20, θ = |30(4) - 5.5(20)| = |120 - 110| = 10 degrees.',
        ],
        highlightTitle: 'Unlock Full 412-Page Digest',
        highlightBody: 'Access complete 10th–46th BCS solved question bank, Bangladesh & International Affairs maps, and ICT notes.',
      },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 312,
    popularityRank: 2,
  },
  {
    id: 'ssc-math-complete',
    title: 'SSC Math Complete',
    type: 'Handnote',
    category: 'school',
    classLabel: 'Class 9–10 (SSC)',
    price: 99,
    originalPrice: 149,
    pages: 210,
    fileSize: '12.8 MB',
    image: '/src/assets/images/book_ssc_math_1795796452882.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Rafiqul Islam, Senior Lecturer',
    description:
      'Neat handwritten-style Class 9–10 General & Higher Math solution notes with theorem proofs, trigonometry tables, and creative question sets.',
    chapters: [
      'Set, Function & Algebraic Expressions',
      'Geometry Theorems & Practical Constructions',
      'Trigonometry, Mensuration & Statistics',
      'All-Board Creative Question Bank',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Chapter 3: Algebraic Expressions',
        heading: 'মান নির্ণয়ের সকল অনুসিদ্ধান্ত (All Identities)',
        content: [
          'বীজগাণিতিক রাশির সৃজনশীল (খ) ও (গ) অংশে (x + 1/x) থেকে x², x³, x⁴ ও x⁵ এর মান নির্ণয় নিয়মিত আসে।',
          'যদি x + 1/x = a হয়, তবে x² + 1/x² = a² - 2 এবং x³ + 1/x³ = a³ - 3a সূত্র দিয়ে কয়েক সেকেন্ডেই যাচাই করা যায়।',
        ],
        highlightTitle: 'x⁵ + 1/x⁵ দ্রুত নির্ণয় কৌশল',
        highlightBody: 'x⁵ + 1/x⁵ = (x² + 1/x²)(x³ + 1/x³) - (x + 1/x)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Chapter 8: Circle Theorems',
        heading: 'উপপাদ্য ২০ — বৃত্তের কেন্দ্রস্থ ও বৃত্তস্থ কোণ',
        content: [
          'বৃত্তের একই চাপের উপর দণ্ডায়মান কেন্দ্রস্থ কোণ বৃত্তস্থ কোণের দ্বিগুণ। প্রমাণের জন্য বিন্দুগামী একটি ব্যাস টেনে বহিঃস্থ কোণের ধর্ম ব্যবহার করা হয়।',
          'উপপাদ্যটি প্রমাণ করার সময় প্রতিটি ধাপের ডানপাশে [ত্রিভুজের বহিঃস্থ কোণ ধর্ম] ও [ব্যাসার্ধ সমান] যুক্তি উল্লেখ করতে হবে।',
        ],
        highlightTitle: 'জ্যামিতি পূর্ণ নম্বর টিপস',
        highlightBody: '∠BOC = 2 × ∠BAC  |  অর্ধবৃত্তস্থ কোণ সর্বদা এক সমকোণ (90°)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Chapter 9: Trigonometry',
        heading: 'ত্রিকোণমিতিক অনুপাত ও প্রমাণ কৌশল',
        content: [
          '৯.১ ও ৯.২ অনুশীলনীর প্রমাণগুলোতে sin θ ও cos θ-তে রূপান্তর করলে জটিল ভগ্নাংশ সহজেই লঘিষ্ঠ আকারে আসে।',
          'মানের ছক মনে রাখতে 0°, 30°, 45°, 60°, 90° এর জন্য √(0/4), √(1/4), √(2/4), √(3/4), √(4/4) নিয়ম অনুসরণ করুন।',
        ],
        highlightTitle: 'Three Pythagorean Identities',
        highlightBody: 'sin²θ + cos²θ = 1   ·   1 + tan²θ = sec²θ   ·   1 + cot²θ = cosec²θ',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Statistics & Mensuration',
        heading: 'পরিসংখ্যান: সংক্ষিপ্ত পদ্ধতিতে গড় ও মধ্যক',
        content: [
          'বোর্ড পরীক্ষার ১১ নম্বর সৃজনশীল প্রশ্নে শ্রেণি ব্যবধান ও গণসংখ্যা সারণি থেকে গড়, মধ্যক ও প্রচুরক নির্ণয় করতে বলা হয়।',
          'মধ্যক = L + (n/2 - Fc) × h / fm সূত্র ব্যবহারের আগে ক্রমযোজিত গণসংখ্যা (Fc) সঠিকভাবে নির্ণয় করা জরুরি।',
        ],
        highlightTitle: 'Unlock Full 210-Page Handnote',
        highlightBody: 'Get handwritten step-by-step proofs for every theorem, construction & all-board CQ solutions.',
      },
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 194,
    popularityRank: 3,
  },
  {
    id: 'english-grammar-handbook',
    title: 'English Grammar',
    type: 'Handbook',
    category: 'school',
    classLabel: 'Class 6–12 & Admission',
    price: 79,
    originalPrice: 129,
    pages: 164,
    fileSize: '9.5 MB',
    image: '/src/assets/images/book_english_grammar_1795796453718.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Nusrat Jahan, DU English',
    description:
      'Essential English grammar rules, right form of verbs, narration, transformation, and university admission error-correction notes.',
    chapters: [
      'Parts of Speech, Tense & Conditionals',
      'Voice, Narration & Sentence Transformation',
      'Modifiers, Connectors & Completing Sentences',
      'Admission & Job Exam Practice Drills',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Chapter 1: Right Form of Verbs',
        heading: 'Subject-Verb Agreement Golden Rules',
        content: [
          '1. When two subjects are joined by "along with, as well as, accompanied by, together with", the verb agrees with the FIRST subject.',
          '2. Collective nouns (jury, committee, audience) take a singular verb when acting as one unit, and plural when divided.',
        ],
        highlightTitle: 'Classic Exam Trap',
        highlightBody: 'The number of students IS increasing.   vs.   A number of students ARE absent.',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Conditionals Mastery',
        heading: 'Zero, 1st, 2nd & 3rd Conditionals Matrix',
        content: [
          'Second Conditional expresses unreal present/future situations: If + Past Simple, Subject + would/could/might + Base Verb.',
          'Third Conditional expresses unfulfilled past regrets: If + Past Perfect (had + V3), Subject + would have + V3.',
        ],
        highlightTitle: 'Inverted Third Conditional',
        highlightBody: '"Had I known the deadline, I would have applied." (= If I had known...)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · HSC Modifiers & Completing Sentences',
        heading: 'Pre-Modifiers vs. Post-Modifiers',
        content: [
          'An appositive renames the noun right beside it without needing a verb (e.g., "Dhaka, the capital of Bangladesh, ...").',
          'Use "too ... to" for negative result and "so ... that" followed by a complete clause with can/could + not.',
        ],
        highlightTitle: 'Board Exam Pattern',
        highlightBody: 'It is high time + Subject + Past Simple (V2)  |  Lest + Subject + should/might + Base Verb',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Admission Error Correction',
        heading: 'Dangling Modifiers & Parallel Structure',
        content: [
          'The subject immediately following an introductory participial phrase must be the doer of that action.',
          'Incorrect: "Walking down the street, the building looked tall." Correct: "Walking down the street, I saw the tall building."',
        ],
        highlightTitle: 'Unlock Full 164-Page Handbook',
        highlightBody: 'Contains 40 grammar modules, 350+ appropriate prepositions, and board/DU practice sets.',
      },
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 176,
    popularityRank: 4,
  },
  {
    id: 'class-8-science-handnote',
    title: 'Class 8 Science & Math Handnote',
    type: 'Handnote',
    category: 'school',
    classLabel: 'Class 8',
    price: 69,
    originalPrice: 110,
    pages: 138,
    fileSize: '8.2 MB',
    image: '/src/assets/images/book_class8_science_1795856513547.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Junior Faculty',
    description:
      'Color-coded Class 8 handwritten notes covering every NCTB chapter, diagram practice, and chapter-end MCQ worksheets.',
    chapters: [
      'Classification of Living Things & Cell Division',
      'Chemical Reactions, Acid-Base & Light',
      'Class 8 Algebra, Patterns & Circle Theorems',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Science Ch 1: Classification',
        heading: 'প্রাণিজগতের শ্রেণিবিন্যাস (Animal Kingdom)',
        content: [
          'অ্যানিম্যালিয়া জগতের ৯টি প্রধান পর্ব রয়েছে: পরিফেরা, নিডারিয়া, প্লাটিহেলমিনথেস, নেমাটোডা, অ্যানেলিডা, আর্থ্রোপোডা, মলাস্কা, একাইনোডার্মাটা ও কর্ডাটা।',
          'আর্থ্রোপোডা প্রাণিজগতের বৃহত্তম পর্ব—এদের সন্ধিযুক্ত উপাঙ্গ ও পুঞ্জাক্ষি থাকে (যেমন: প্রজাপতি, চিংড়ি, আরশোলা)।',
        ],
        highlightTitle: 'সহজ মনে রাখার ছক',
        highlightBody: 'শ্রেণিবিন্যাসের জনক: ক্যারোলাস লিনিয়াস  |  দ্বিপদ নামকরণ: গণ (Genus) + প্রজাতি (Species)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Science Ch 2: Cell Division',
        heading: 'মাইটোসিস ও মিয়োসিস কোষ বিভাজনের পার্থক্য',
        content: [
          'মাইটোসিস দেহকোষে ঘটে এবং একে সমীকরণিক বিভাজন বলে, কারণ অপত্য কোষে ক্রোমোজোম সংখ্যা মাতৃকোষের সমান থাকে।',
          'মিয়োসিস জনন মাতৃকোষে ঘটে; ক্রোমোজোম সংখ্যা অর্ধেক হয় বলে একে হ্রাসমূলক বিভাজন বলে।',
        ],
        highlightTitle: 'মাইটোসিসের ৫টি ধাপ',
        highlightBody: 'প্রোফেজ → প্রো-মেটাফেজ → মেটাফেজ → অ্যানাফেজ → টেলোফেজ',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Math Ch 1: Patterns',
        heading: 'প্যাটার্ন, ম্যাজিক বর্গ ও ফিবোনাচ্চি সংখ্যা',
        content: [
          'ফিবোনাচ্চি ধারায় প্রতিটি সংখ্যা তার পূর্ববর্তী দুটি সংখ্যার যোগফল: ০, ১, ১, ২, ৩, ৫, ৮, ১৩, ২১...',
          'n-ক্রমের ম্যাজিক বর্গের ম্যাজিক সংখ্যা নির্ণয়ের সূত্র হলো [n(n² + 1)] / 2; যেমন ৩-ক্রমের ম্যাজিক সংখ্যা ১৫।',
        ],
        highlightTitle: 'বীজগাণিতিক রাশি উদাহরণ',
        highlightBody: 'সংখ্যাগুলো ৪, ৭, ১০, ১৩... হলে k-তম পদ = 3k + 1',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Worksheet',
        heading: 'অধ্যায়ভিত্তিক সংক্ষিপ্ত প্রশ্ন ও MCQ',
        content: [
          'প্রশ্ন: কোন পর্বের প্রাণীদের দেহে নিডোব্লাস্ট কোষ পাওয়া যায়? উত্তর: নিডারিয়া (যেমন: হাইড্রা)।',
          'প্রশ্ন: প্রশমন বিক্রিয়ায় এসিড ও ক্ষার বিক্রিয়া করে কী তৈরি করে? উত্তর: লবণ ও পানি।',
        ],
        highlightTitle: 'Unlock Full 138-Page Handnote',
        highlightBody: 'All Class 8 Science diagrams, Chemistry equations & Math chapter solutions included.',
      },
    ],
    rating: 4.7,
    reviewCount: 118,
    popularityRank: 7,
  },
  {
    id: 'du-ka-unit-handnote',
    title: 'DU Ka-Unit Physics & Chemistry PDF',
    type: 'PDF Bundle',
    category: 'university',
    classLabel: 'University Admission',
    price: 169,
    originalPrice: 240,
    pages: 320,
    fileSize: '21.0 MB',
    image: '/src/assets/images/book_university_admission_1795848773447.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'DU Scholars Panel',
    description:
      'High-yield Dhaka University Ka-Unit concept book with written math tricks, organic chemistry reaction maps, and 15 years of solved questions.',
    chapters: [
      'High-Yield Physics Rapid Calculation Tricks',
      'Organic & Quantitative Chemistry Mind Maps',
      'DU Written + MCQ Solved Archive (2010–2025)',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Rapid Physics Tricks (No Calculator)',
        heading: 'Mental Approximation & Ratio Hacks for DU Ka',
        content: [
          'Since calculators are strictly prohibited in the DU Ka-Unit exam, convert physical relations into proportional ratios before substituting numbers.',
          'Example: Kinetic Energy E = p² / (2m). If momentum p increases by 20%, E becomes (1.2)² = 1.44 times, a 44% increase!',
        ],
        highlightTitle: '10-Second Percentage Shortcut',
        highlightBody: 'Net % change = x + y + (xy / 100)  [Works for area, KE, and resistance changes]',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Organic Chemistry Reaction Map',
        heading: 'Aldol vs. Cannizzaro Reaction Distinction',
        content: [
          'Aldol Condensation requires at least one α-hydrogen (e.g., ethanal, propanal) in presence of dilute NaOH.',
          'Cannizzaro Reaction occurs ONLY in aldehydes lacking α-hydrogen (e.g., HCHO, Benzaldehyde) with concentrated NaOH (50%), yielding an alcohol + carboxylic acid salt.',
        ],
        highlightTitle: 'DU Written Favorite',
        highlightBody: '2 HCHO + conc. NaOH → CH₃OH (Methanol) + HCOONa (Sodium formate)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Quantitative Chemistry',
        heading: 'pH & Buffer Calculation Without Calculator',
        content: [
          'Use log₁₀(2) ≈ 0.301, log₁₀(3) ≈ 0.477, and log₁₀(5) ≈ 0.699 to solve Henderson-Hasselbalch problems accurately within seconds.',
          'Remember: pH of 10⁻⁸ M HCl is NOT 8; adding water auto-ionization [H⁺] = 10⁻⁷ gives pH ≈ 6.96.',
        ],
        highlightTitle: 'Must-Memorize Log Values',
        highlightBody: 'log 2 = 0.30  ·  log 3 = 0.48  ·  log 7 = 0.85  ·  Kw = 10⁻¹⁴ at 25°C',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · DU Archive Question',
        heading: 'DU Ka-Unit Written + MCQ Question Style',
        content: [
          'Written Prompt: Derive the relation between escape velocity (ve) and orbital velocity (v₀) near Earth’s surface.',
          'Key Step: ve = √(2gR) and v₀ = √(gR), hence ve = √2 · v₀ ≈ 1.414 × 7.92 ≈ 11.2 km/s.',
        ],
        highlightTitle: 'Unlock Full 320-Page PDF Bundle',
        highlightBody: 'Complete calculator-free math tricks, organic mind maps & 15-year DU Ka-Unit solved archive.',
      },
    ],
    rating: 4.9,
    reviewCount: 205,
    popularityRank: 5,
  },
];

export const NOTE_BUNDLES: NoteBundleItem[] = [
  {
    id: 'bundle-hsc-science',
    titleBn: 'এইচএসসি বিজ্ঞান ও গ্রামার মেগা বান্ডিল',
    titleEn: 'HSC Science & Grammar Complete Notes Bundle',
    subtitleBn: 'পদার্থবিজ্ঞান মাস্টার + ইংরেজি গ্রামার + ঢাবি ক-ইউনিট পিডিএফ',
    subtitleEn: 'HSC Physics Master + English Grammar + DU Ka-Unit Prep PDF',
    category: 'college',
    levelLabelBn: 'কলেজ ও এইচএসসি',
    levelLabelEn: 'Class 11–12 (HSC)',
    author: 'Expose Academic Team',
    bundlePrice: 289,
    originalTotalPrice: 568,
    includedProductIds: [
      'hsc-physics-master',
      'english-grammar-handbook',
      'du-ka-unit-handnote',
    ],
    bonusNotesBn: [
      'বোনাস: এইচএসসি ২০২৬ পদার্থ ও রসায়ন সূত্র পকেট শিট',
      'বোনাস: বোর্ড সৃজনশীল (CQ) ফাইনাল সাজেশন পিডিএফ',
    ],
    bonusNotesEn: [
      'Bonus: HSC 2026 Physics & Chemistry Formula Pocket Sheet',
      'Bonus: All-Board Creative Question (CQ) Final Suggestion PDF',
    ],
    descriptionBn:
      'একাদশ-দ্বাদশ শ্রেণির বোর্ড পরীক্ষা এবং বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি একসাথে সম্পন্ন করার জন্য ৩টি পূর্ণাঙ্গ হ্যান্ডনোট ও ই-বুকের বিশেষ বান্ডিল।',
    descriptionEn:
      'All-in-one study bundle combining HSC Physics 1st & 2nd paper notes, complete English Grammar mastery, and University Admission concept hacks.',
    rating: 4.9,
    reviewCount: 164,
    popular: true,
  },
  {
    id: 'bundle-ssc-complete',
    titleBn: 'মাধ্যমিক ও এসএসসি অল-সাবজেক্ট নোটস বান্ডিল',
    titleEn: 'Secondary & SSC All-in-One Notes Bundle',
    subtitleBn: 'এসএসসি গণিত হ্যান্ডনোট + ইংরেজি গ্রামার + ক্লাস ৮ বিজ্ঞান নোট',
    subtitleEn: 'SSC Math Complete + English Grammar + Class 8 Science Notes',
    category: 'school',
    levelLabelBn: 'মাধ্যমিক (৬ষ্ঠ–১০ম ও এসএসসি)',
    levelLabelEn: 'Secondary (Class 6–10 & SSC)',
    author: 'Rafiqul Islam & Expose Junior Faculty',
    bundlePrice: 179,
    originalTotalPrice: 388,
    includedProductIds: [
      'ssc-math-complete',
      'english-grammar-handbook',
      'class-8-science-handnote',
    ],
    bonusNotesBn: [
      'বোনাস: জ্যামিতি উপপাদ্য ও সম্পাদ্য শর্টকাট ফ্ল্যাশশিট',
      'বোনাস: এসএসসি সাধারণ ও উচ্চতর গণিত ফাইনাল মডেল টেস্ট প্যাক',
    ],
    bonusNotesEn: [
      'Bonus: Geometry Theorems & Constructions Flash Sheet',
      'Bonus: SSC General & Higher Math Final Model Test Pack',
    ],
    descriptionBn:
      'মাধ্যমিক ও এসএসসি পরীক্ষার্থীদের গণিত, ইংরেজি গ্রামার এবং বিজ্ঞান ভীতি দূর করতে হাতে লেখা পরিচ্ছন্ন হ্যান্ডনোটের সাশ্রয়ী কম্বো বান্ডিল।',
    descriptionEn:
      'Affordable secondary school & SSC bundle featuring step-by-step handwritten math proofs, science diagrams, and essential English grammar.',
    rating: 4.8,
    reviewCount: 142,
    popular: true,
  },
  {
    id: 'bundle-university-admission',
    titleBn: 'বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি সুপার বান্ডিল',
    titleEn: 'University Admission Mega Prep Bundle',
    subtitleBn: 'ঢাবি ক-ইউনিট পিডিএফ + এইচএসসি পদার্থবিজ্ঞান + ইংরেজি গ্রামার',
    subtitleEn: 'DU Ka-Unit Physics & Chemistry + HSC Physics + English Grammar',
    category: 'university',
    levelLabelBn: 'বিশ্ববিদ্যালয় ভর্তি',
    levelLabelEn: 'University Admission (DU / GST)',
    author: 'DU Scholars Panel',
    bundlePrice: 279,
    originalTotalPrice: 568,
    includedProductIds: [
      'du-ka-unit-handnote',
      'hsc-physics-master',
      'english-grammar-handbook',
    ],
    bonusNotesBn: [
      'বোনাস: ক্যালকুলেটর ছাড়া দ্রুত অঙ্ক সমাধানের শর্টকাট হ্যান্ডবুক',
      'বোনাস: ঢাবি, রাবি, জাবি ও GST বিগত ১০ বছরের প্রশ্ন সমাধান',
    ],
    bonusNotesEn: [
      'Bonus: Calculator-Free Rapid Math Calculation Handbook',
      'Bonus: DU, RU, JU & GST 10-Year Solved Question Archive',
    ],
    descriptionBn:
      'ঢাকা বিশ্ববিদ্যালয় ও গুচ্ছ ভর্তি পরীক্ষার MCQ এবং লিখিত অংশের জন্য শর্টকাট টেকনিক, জৈব রসায়ন মাইন্ড ম্যাপ ও ইংরেজি গ্রামার বান্ডিল।',
    descriptionEn:
      'Tailored for Dhaka University & GST Cluster admission aspirants with written exam templates, organic reaction maps, and English error correction.',
    rating: 4.9,
    reviewCount: 189,
    popular: true,
  },
  {
    id: 'bundle-bcs-job-combo',
    titleBn: 'বিসিএস ও সরকারি চাকরি কমপ্লিট নোটস বান্ডিল',
    titleEn: 'BCS & Govt Job Complete Notes Bundle',
    subtitleBn: 'বিসিএস প্রিলি ডাইজেস্ট + ইংরেজি গ্রামার ও ভোকাবুলারি হ্যান্ডবুক',
    subtitleEn: 'BCS Preparation Guide + English Grammar & Vocabulary Handbook',
    category: 'job-prep',
    levelLabelBn: 'চাকরি ও বিসিএস প্রস্তুতি',
    levelLabelEn: 'BCS, Bank & Govt Jobs',
    author: 'Career & Cadre Cell',
    bundlePrice: 209,
    originalTotalPrice: 428,
    includedProductIds: [
      'bcs-preparation-guide',
      'english-grammar-handbook',
    ],
    bonusNotesBn: [
      'বোনাস: সাম্প্রতিক সাধারণ জ্ঞান ও বাজেট হাইলাইটস ডাইজেস্ট',
      'বোনাস: ব্যাংক ও পিএসসি মানসিক দক্ষতা শর্টকাট নোট',
    ],
    bonusNotesEn: [
      'Bonus: Monthly Current Affairs & National Budget Digest',
      'Bonus: Bank & BPSC Mental Ability Shortcut Notes',
    ],
    descriptionBn:
      'বিসিএস প্রিলিমিনারি, প্রাইমারি শিক্ষক নিয়োগ এবং ব্যাংক জব প্রস্তুতির সম্পূর্ণ ডাইজেস্ট ও ইংরেজি গ্রামারের সাশ্রয়ী কম্বো প্যাকেজ।',
    descriptionEn:
      'Comprehensive career bundle pairing the 412-page BCS Preliminary Digest with the complete English Grammar & Admission/Job Drill Handbook.',
    rating: 4.9,
    reviewCount: 215,
    popular: true,
  },
];

export function getBundleProducts(bundle: NoteBundleItem): ProductItem[] {
  return bundle.includedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((item): item is ProductItem => Boolean(item));
}

export function computeCustomBundlePricing(selectedProducts: ProductItem[]): {
  individualSum: number;
  originalSum: number;
  discountPercent: number;
  bundlePrice: number;
  savingsAmount: number;
} {
  const individualSum = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const originalSum = selectedProducts.reduce((sum, p) => sum + p.originalPrice, 0);
  const discountPercent =
    selectedProducts.length >= 3 ? 25 : selectedProducts.length === 2 ? 15 : 0;
  const bundlePrice = Math.round(individualSum * (1 - discountPercent / 100));
  const savingsAmount = Math.max(0, individualSum - bundlePrice);
  return {
    individualSum,
    originalSum,
    discountPercent,
    bundlePrice,
    savingsAmount,
  };
}

export const INITIAL_CIRCULARS: CircularItem[] = [
  {
    id: 'adm-du-2026',
    kind: 'admission',
    title: 'Dhaka University Admission 2026-27',
    organization: 'University of Dhaka',
    date: 'Nov 10, 2026',
    deadline: 'Dec 15, 2026',
    vacancies: '5,965 Seats',
    location: 'Dhaka',
    salaryOrSeats: 'Ka, Kha, Ga, Cha Units',
    qualification: 'SSC + HSC GPA 8.00 (Science) / 7.50 (Arts & Commerce)',
    category: 'University Admission',
    summary:
      'Online application open for 1st Year Honors Admission across Science, Arts, Law & Social Science, and Business Studies faculties.',
    applyUrl: 'https://admission.eis.du.ac.bd',
  },
  {
    id: 'adm-gst-2026',
    kind: 'admission',
    title: 'GST Integrated University Admission 2026-27',
    organization: 'GST Cluster University Admission Committee',
    date: 'Nov 08, 2026',
    deadline: 'Dec 18, 2026',
    vacancies: '21,500+ Seats',
    location: '24 General & Science Universities',
    salaryOrSeats: 'A (Science), B (Humanities), C (Business)',
    qualification: 'SSC + HSC Combined GPA 8.00 (Science) / 6.50–7.00 (Others)',
    category: 'University Admission',
    summary:
      'Centralized admission notice for 24 public universities under the GST cluster system across Bangladesh.',
    applyUrl: 'https://gstadmission.ac.bd',
  },
  {
    id: 'adm-xi-2026',
    kind: 'admission',
    title: 'HSC Class XI Central College Admission 2026',
    organization: 'Ministry of Education (XI Class Admission Board)',
    date: 'Nov 05, 2026',
    deadline: 'Dec 12, 2026',
    vacancies: 'All Govt & Non-Govt Colleges',
    location: 'Nationwide (Online Portal)',
    salaryOrSeats: 'Science, Humanities & Business Studies',
    qualification: 'SSC / Equivalent Pass in 2024–2026',
    category: 'College Admission',
    summary:
      'Centralized online application and merit selection schedule for Class XI admission across all education boards.',
    applyUrl: 'https://xiclassadmission.gov.bd',
  },
  {
    id: 'job-bb-2026',
    kind: 'job',
    title: 'Bangladesh Bank Job Circular',
    organization: 'Bangladesh Bank (Bankers Selection Committee)',
    date: 'Nov 09, 2026',
    deadline: 'Dec 20, 2026',
    vacancies: '225 Posts',
    location: 'Dhaka & Regional Offices',
    salaryOrSeats: 'Grade 9 (BDT 22,000 – 53,060)',
    qualification: 'Masters / 4-Year Honors in Economics, Finance, CSE, or Statistics',
    category: 'Bank Job',
    summary:
      'Recruitment circular for Assistant Director (General & IT) at Bangladesh Bank. Selection includes MCQ, Written, and Viva stages.',
    applyUrl: 'https://erecruitment.bb.org.bd',
  },
  {
    id: 'job-moe-2026',
    kind: 'job',
    title: 'Ministry of Education Job',
    organization: 'Secondary and Higher Education Division',
    date: 'Nov 08, 2026',
    deadline: 'Dec 18, 2026',
    vacancies: '148 Posts',
    location: 'Dhaka Secretariat & District Offices',
    salaryOrSeats: 'Grade 11–16 (BDT 12,500 – 30,230)',
    qualification: 'Bachelor Degree / HSC with Computer Proficiency',
    category: 'Ministry & Govt',
    summary:
      'Applications invited for Computer Operator, Office Assistant, and Accounts Assistant under the Ministry of Education.',
    applyUrl: 'https://shed.teletalk.com.bd',
  },
  {
    id: 'job-bpsc-2026',
    kind: 'job',
    title: 'BPSC Circular 2026',
    organization: 'Bangladesh Public Service Commission (BPSC)',
    date: 'Nov 06, 2026',
    deadline: 'Dec 30, 2026',
    vacancies: '1,840 Posts',
    location: 'All Districts',
    salaryOrSeats: 'Grade 9 Cadre & Non-Cadre',
    qualification: '4-Year Honors / Masters in Relevant Discipline',
    category: 'BCS & Cadre',
    summary:
      'Official BPSC recruitment notice for BCS General, Technical/Professional Cadre, and Non-Cadre Lecturer positions.',
    applyUrl: 'https://bpsc.teletalk.com.bd',
  },
  {
    id: 'job-primary-2026',
    kind: 'job',
    title: 'Govt Primary Assistant Teacher Circular 2026',
    organization: 'Directorate of Primary Education (DPE)',
    date: 'Nov 02, 2026',
    deadline: 'Dec 22, 2026',
    vacancies: '6,500+ Posts',
    location: 'Upazila-wise Nationwide',
    salaryOrSeats: 'Grade 13 (BDT 11,000 – 26,590)',
    qualification: 'Bachelor Degree (2nd Class / CGPA 2.5+)',
    category: 'Education Sector',
    summary:
      'Nationwide recruitment for Assistant Teacher positions in government primary schools across all divisions.',
    applyUrl: 'https://dpe.teletalk.com.bd',
  },
  {
    id: 'job-brac-private-2026',
    kind: 'job',
    title: 'BRAC Young Professionals & Management Trainee 2026',
    organization: 'BRAC Bangladesh (Private / NGO)',
    date: 'Nov 04, 2026',
    deadline: 'Dec 16, 2026',
    vacancies: '45 Posts',
    location: 'Dhaka & Field Offices',
    salaryOrSeats: 'BDT 42,000 – 55,000 / Month',
    qualification: 'Bachelor / Masters in Economics, BBA, or Development Studies',
    category: 'Private Jobs',
    summary:
      'Management trainee intake for recent graduates seeking leadership careers across social development, microfinance, and operations.',
    applyUrl: 'https://careers.brac.net',
  },
  {
    id: 'job-remote-edtech-2026',
    kind: 'job',
    title: 'Remote Academic Content Writer & Math Reviewer',
    organization: 'Expose Digital Publishing (Remote)',
    date: 'Nov 11, 2026',
    deadline: 'Dec 28, 2026',
    vacancies: '12 Posts',
    location: 'Remote (Work from Home)',
    salaryOrSeats: 'BDT 18,000 – 32,000 / Month',
    qualification: 'Public University Honours / Studying 3rd-4th Year in Science or English',
    category: 'Remote Jobs',
    summary:
      'Flexible remote opportunity creating SSC, HSC, and admission MCQ explanations and structured digital handnotes from home.',
    applyUrl: 'https://expose-edu.com',
  },
];

export const FREE_RESOURCES: FreeResourceItem[] = [
  {
    id: 'free-ssc-formulas',
    title: 'SSC All Math & Physics Formula Sheet 2026',
    category: 'Free PDF Notes',
    classLabel: 'Class 9–10 (SSC)',
    format: 'PDF Sheet',
    size: '2.1 MB',
    downloads: 18420,
    summary: 'Concise 24-page formula summary sheet covering Algebra, Trigonometry, Motion, Force, and Electricity.',
    contentPreview: [
      '1. Quadratic Formula: x = (-b ± √(b² - 4ac)) / 2a',
      '2. Equations of Motion: v = u + at, s = ut + ½at², v² = u² + 2as',
      '3. Ohm Law & Power: V = IR, P = VI = I²R = V²/R',
    ],
  },
  {
    id: 'free-du-questions',
    title: 'Dhaka University Ka-Unit Past 5 Years Question & Key',
    category: 'Previous Year Questions',
    classLabel: 'University Admission',
    format: 'PDF Archive',
    size: '4.8 MB',
    downloads: 14210,
    summary: 'Complete DU Ka-Unit MCQ and Written question papers from 2021 to 2025 with verified answer keys.',
    contentPreview: [
      'Includes Physics, Chemistry, Higher Math & Biology Sections',
      'Verified official answer keys with short solution hints',
      'Topic-wise weightage breakdown for quick revision',
    ],
  },
  {
    id: 'free-hsc-syllabus',
    title: 'HSC 2026 Short Syllabus & Final Suggestion',
    category: 'Syllabus & Suggestion',
    classLabel: 'Class 11–12 (HSC)',
    format: 'PDF Guide',
    size: '1.9 MB',
    downloads: 22950,
    summary: 'Official chapter breakdown and starred creative question suggestions for Bangla, English, ICT, Physics & Math.',
    contentPreview: [
      'Bangla 1st & 2nd Paper Grammar & Essay Suggestions',
      'English 1st Paper Flow-Chart & Summary Topics',
      'ICT Chapter 3–5 Logic Gate & HTML Practical Bank',
    ],
  },
  {
    id: 'free-bcs-gk',
    title: 'BCS & Bank Job Monthly Current Affairs Digest',
    category: 'Study Materials',
    classLabel: 'Job Preparation',
    format: 'PDF Digest',
    size: '3.2 MB',
    downloads: 11680,
    summary: 'Updated national budget highlights, economic indices, international summits, and 150 rapid-fire GK MCQs.',
    contentPreview: [
      'Bangladesh Economic Review & GDP Sectoral Data',
      'Recent Appointments, Summits & Nobel Highlights',
      '150 Practice MCQs with Answer Key',
    ],
  },
  {
    id: 'free-english-ebook',
    title: 'Free Ebook: 500 Essential Academic & Job Vocabulary',
    category: 'Free Ebooks',
    classLabel: 'Class 8–12 & Admission',
    format: 'Free Ebook',
    size: '2.7 MB',
    downloads: 15890,
    summary: 'Compact bilingual vocabulary ebook with synonyms, antonyms, prepositions, and sentence examples.',
    contentPreview: [
      '300 High-Frequency Admission & BCS Words',
      '120 Appropriate Prepositions in Context',
      '80 Common Idioms & Phrases with Bangla Meaning',
    ],
  },
  {
    id: 'free-ssc-suggestion',
    title: 'SSC 2026 All Board Final Exam Suggestion Pack',
    category: 'Exam Suggestions',
    classLabel: 'Class 9–10 (SSC)',
    format: 'PDF Guide',
    size: '2.4 MB',
    downloads: 26340,
    summary: 'Starred chapter-by-chapter creative & MCQ suggestions curated from the last 7 years of board trends.',
    contentPreview: [
      'Physics, Chemistry, Biology & Higher Math Starred Topics',
      'Bangla & English Essay / Paragraph Priority List',
      'Time Allocation Blueprint for Board Exam Hall',
    ],
  },
  {
    id: 'free-admission-guideline',
    title: 'Admission Preparation Roadmap & GPA Calculator Guide',
    category: 'Admission Preparation Resources',
    classLabel: 'University & College',
    format: 'PDF Handbook',
    size: '1.6 MB',
    downloads: 13450,
    summary: 'Complete guide to DU, RU, CU, JU, GST, and College admission eligibility criteria, marks distribution, and 90-day study plan.',
    contentPreview: [
      'DU Ka/Kha/Ga & GST Unit Marks Breakdown',
      'GPA Calculation Formula & Subject Requirements',
      '90-Day Daily Revision Schedule Template',
    ],
  },
];

export const MODEL_TESTS: ModelTestSet[] = [
  {
    id: 'test-ssc-hsc',
    categoryTag: 'ssc-hsc',
    title: 'SSC & HSC Model Test',
    subtitle: 'Physics, Chemistry & General Math Quick Challenge',
    durationMinutes: 5,
    totalMarks: 5,
    questions: [
      {
        id: 'q1',
        question: 'If a body starts from rest with uniform acceleration 4 m/s², what distance does it cover in 3 seconds?',
        options: ['12 m', '18 m', '24 m', '36 m'],
        correctIndex: 1,
        explanation: 'Using s = ut + ½at² with u = 0: s = 0 + ½ × 4 × 3² = 18 m.',
      },
      {
        id: 'q2',
        question: 'What is the SI unit of electrical resistance?',
        options: ['Watt', 'Volt', 'Ohm', 'Coulomb'],
        correctIndex: 2,
        explanation: 'Electrical resistance is measured in Ohms (Ω), defined as 1 Volt per Ampere.',
      },
      {
        id: 'q3',
        question: 'If sin θ = 1/2 and θ is acute, what is the value of cos 2θ?',
        options: ['1/2', '√3/2', '0', '1'],
        correctIndex: 0,
        explanation: 'Since sin θ = 1/2, θ = 30°, so cos 2θ = cos 60° = 1/2.',
      },
      {
        id: 'q4',
        question: 'Which gas turns lime water milky?',
        options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
        correctIndex: 2,
        explanation: 'CO₂ reacts with Ca(OH)₂ to form insoluble white CaCO₃ precipitate.',
      },
      {
        id: 'q5',
        question: 'The focal length of a plane mirror is:',
        options: ['Zero', '10 cm', 'Infinity', '-10 cm'],
        correctIndex: 2,
        explanation: 'A plane mirror has an infinite radius of curvature, hence infinite focal length.',
      },
    ],
  },
  {
    id: 'test-admission',
    categoryTag: 'admission',
    title: 'University Admission Test',
    subtitle: 'English, Analytical & Science Admission Drill',
    durationMinutes: 5,
    totalMarks: 5,
    questions: [
      {
        id: 'aq1',
        question: 'Choose the correct sentence:',
        options: [
          'Neither of the students were present.',
          'Neither of the students was present.',
          'Neither of the student was present.',
          'Neither of the students are present.',
        ],
        correctIndex: 1,
        explanation: '"Neither of + plural noun" takes a singular verb ("was").',
      },
      {
        id: 'aq2',
        question: 'If log₁₀(x) = 2, what is the value of x?',
        options: ['20', '100', '1000', '2'],
        correctIndex: 1,
        explanation: 'log₁₀(x) = 2 means x = 10² = 100.',
      },
      {
        id: 'aq3',
        question: 'Which organelle is known as the powerhouse of the cell?',
        options: ['Ribosome', 'Golgi body', 'Mitochondria', 'Lysosome'],
        correctIndex: 2,
        explanation: 'Mitochondria generate most of the cell’s ATP through cellular respiration.',
      },
      {
        id: 'aq4',
        question: 'The synonym of "Ephemeral" is:',
        options: ['Permanent', 'Short-lived', 'Ancient', 'Rigid'],
        correctIndex: 1,
        explanation: 'Ephemeral means lasting for a very short time.',
      },
      {
        id: 'aq5',
        question: 'Derivative of e^(3x) with respect to x is:',
        options: ['e^(3x)', '3e^(3x)', 'e^(3x)/3', '3x·e^(3x)'],
        correctIndex: 1,
        explanation: 'By chain rule, d/dx[e^(3x)] = 3e^(3x).',
      },
    ],
  },
  {
    id: 'test-bcs',
    categoryTag: 'job-prep',
    title: 'BCS & Bank Job Test',
    subtitle: 'Bangladesh Affairs, ICT & Mental Ability Mock',
    durationMinutes: 5,
    totalMarks: 5,
    questions: [
      {
        id: 'bq1',
        question: 'In which year did Bangladesh become a member of the United Nations?',
        options: ['1972', '1973', '1974', '1975'],
        correctIndex: 2,
        explanation: 'Bangladesh was admitted as the 136th member of the UN on 17 September 1974.',
      },
      {
        id: 'bq2',
        question: 'Which protocol is used to translate domain names into IP addresses?',
        options: ['HTTP', 'FTP', 'DNS', 'SMTP'],
        correctIndex: 2,
        explanation: 'Domain Name System (DNS) resolves human-readable domain names to IP addresses.',
      },
      {
        id: 'bq3',
        question: 'Find the next number in the series: 3, 7, 15, 31, ___',
        options: ['47', '59', '63', '65'],
        correctIndex: 2,
        explanation: 'Each term follows (previous × 2) + 1: 31 × 2 + 1 = 63.',
      },
      {
        id: 'bq4',
        question: 'Who is the author of the novel "Lalsalu"?',
        options: ['Syed Waliullah', 'Zahir Raihan', 'Shaukat Osman', 'Humayun Ahmed'],
        correctIndex: 0,
        explanation: 'Syed Waliullah published the classic Bengali novel Lalsalu in 1948.',
      },
      {
        id: 'bq5',
        question: 'A product priced at ৳400 is sold at a 15% discount. What is the selling price?',
        options: ['৳320', '৳340', '৳350', '৳360'],
        correctIndex: 1,
        explanation: '15% of 400 = 60, so selling price = 400 - 60 = ৳340.',
      },
    ],
  },
  {
    id: 'test-english-gk',
    categoryTag: 'english-gk',
    title: 'English & General Knowledge Challenge',
    subtitle: 'Grammar, Vocabulary & Current Affairs Drill',
    durationMinutes: 5,
    totalMarks: 5,
    questions: [
      {
        id: 'eq1',
        question: 'He is good ___ mathematics.',
        options: ['in', 'at', 'on', 'with'],
        correctIndex: 1,
        explanation: 'The correct preposition with "good" indicating skill or proficiency is "at".',
      },
      {
        id: 'eq2',
        question: 'Which river enters Bangladesh as the Jamuna?',
        options: ['Padma', 'Brahmaputra', 'Meghna', 'Teesta'],
        correctIndex: 1,
        explanation: 'The main distributary channel of the Brahmaputra River in Bangladesh is known as the Jamuna.',
      },
      {
        id: 'eq3',
        question: 'Identify the passive form of: "She wrote a letter."',
        options: [
          'A letter is written by her.',
          'A letter was written by her.',
          'A letter has been written by her.',
          'A letter was being written by her.',
        ],
        correctIndex: 1,
        explanation: 'Simple past active converts to "was/were + past participle" in passive voice.',
      },
      {
        id: 'eq4',
        question: 'Where is the headquarters of UNESCO located?',
        options: ['Geneva', 'New York', 'Paris', 'Vienna'],
        correctIndex: 2,
        explanation: 'UNESCO is headquartered at Place de Fontenoy in Paris, France.',
      },
      {
        id: 'eq5',
        question: 'What does the idiom "Once in a blue moon" mean?',
        options: ['Every night', 'Very rarely', 'Suddenly', 'Forever'],
        correctIndex: 1,
        explanation: '"Once in a blue moon" means something that happens very rarely.',
      },
    ],
  },
];
