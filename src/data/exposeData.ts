export type PageId =
  | 'home'
  | 'ebooks'
  | 'ebook-details'
  | 'checkout'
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
  type: 'Ebook' | 'Handnote' | 'Handbook' | 'PDF Note';
  category: Exclude<CategoryKey, 'all'>;
  classLabel: string;
  classTags: string[];
  subjects: string[];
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
    classTags: ['college', 'hsc', 'class-11', 'class-12'],
    subjects: ['physics'],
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
    classTags: ['job-prep', 'bcs'],
    subjects: ['bangla', 'english', 'gk', 'math'],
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
    classTags: ['school', 'ssc', 'class-9', 'class-10'],
    subjects: ['math'],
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
    classTags: ['school', 'secondary', 'ssc', 'college', 'hsc', 'admission', 'class-6', 'class-7', 'class-8', 'class-9', 'class-10', 'class-11', 'class-12'],
    subjects: ['english'],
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
    classTags: ['school', 'secondary', 'class-6', 'class-7', 'class-8'],
    subjects: ['science', 'math'],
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
    type: 'PDF Note',
    category: 'university',
    classLabel: 'University Admission',
    classTags: ['university', 'admission'],
    subjects: ['physics', 'chemistry'],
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
        highlightTitle: 'Unlock Full 320-Page PDF Note',
        highlightBody: 'Complete calculator-free math tricks, organic mind maps & 15-year DU Ka-Unit solved archive.',
      },
    ],
    rating: 4.9,
    reviewCount: 205,
    popularityRank: 5,
  },
  {
    id: 'ssc-bangla-first-paper',
    title: 'SSC Bangla 1st Paper Master Book',
    type: 'Ebook',
    category: 'school',
    classLabel: 'Class 9–10 (SSC)',
    classTags: ['school', 'ssc', 'class-9', 'class-10'],
    subjects: ['bangla'],
    price: 95,
    originalPrice: 145,
    pages: 224,
    fileSize: '14.2 MB',
    image: '/src/assets/images/book_ssc_math_1795796452882.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Bangla Panel',
    description:
      'NCTB-aligned SSC Bangla 1st Paper Master Book with prose-poetry summaries, word meanings, creative question (CQ) outlines, and all-board MCQ solutions.',
    chapters: [
      'গদ্য ও কবিতার মূলভাব ও শব্দার্থ',
      'সহপাঠ (কাকতাড়ুয়া ও বহিপীর) বিশ্লেষণ',
      'অধ্যায়ভিত্তিক সৃজনশীল (CQ) ও MCQ ব্যাংক',
      'বিগত সব বোর্ডের প্রশ্ন ও সমাধান',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · গদ্য অংশ: সুভা',
        heading: 'গল্পের মূলভাব ও চরিত্র বিশ্লেষণ',
        content: [
          'রবীন্দ্রনাথ ঠাকুরের "সুভা" গল্পে বাকপ্রতিবন্ধী এক কিশোরীর নিঃশব্দ অনুভূতি ও প্রকৃতির সাথে নিবিড় সম্পর্কের চিত্র ফুটে উঠেছে।',
          'বোর্ড পরীক্ষায় "গ" ও "ঘ" নম্বর প্রশ্নে সুভার একাকিত্ব এবং প্রতাপের প্রতি তার নীরব আকর্ষণ বিশ্লেষণমূলকভাবে লিখতে হয়।',
        ],
        highlightTitle: 'গুরুত্বপূর্ণ জ্ঞানমূলক তথ্য',
        highlightBody: 'সুভার পুরো নাম: সুভাষিণী  |  বাঁশিতে সুর তুলত: গোঁসাইদের ছোট ছেলে প্রতাপ',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · কবিতা অংশ: কপোতাক্ষ নদ',
        heading: 'সনেট বা চতুর্দশপদী কবিতার ছন্দ ও মিলবিন্যাস',
        content: [
          'মাইকেল মধুসূদন দত্তের "কপোতাক্ষ নদ" একটি অমিত্রাক্ষর সনেট; এর অষ্টকে রয়েছে ভাবের প্রবর্তনা ও ষটকে রয়েছে ভাবের পরিণতি।',
          'প্রবাস জীবনে বসেও কবির শৈশবের কপোতাক্ষ নদের প্রতি গভীর স্মৃতিকাতরতা কবিতাটির মূল উপজীব্য।',
        ],
        highlightTitle: 'ছন্দ ও অন্ত্যমিল সূত্র',
        highlightBody: 'অষ্টক: কখকখ কখখক  ·  ষটক: গঘগঘ গঘ  ·  মোট ১৪ চরণ (প্রতি চরণে ১৪ মাত্রা)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · সহপাঠ: বহিপীর',
        heading: 'নাটকের মূল দ্বন্দ্ব ও সংলাপ বিশ্লেষণ',
        content: [
          'সৈয়দ ওয়ালীউল্লাহর "বহিপীর" নাটকে কুসংস্কারাচ্ছন্ন পীরপ্রথার বিরুদ্ধে নতুন প্রজন্মের প্রতিবাদ ও মানবিকতাবোধ তুলে ধরা হয়েছে।',
          'তাহেরার সাহসী সিদ্ধান্ত ও হাশেম আলীর যুক্তিবাদী মনোভাব নাটকটিকে কালোত্তীর্ণ করেছে।',
        ],
        highlightTitle: 'সৃজনশীল উত্তরের কৌশল',
        highlightBody: 'নাটকের উদ্ধৃতি সঠিকভাবে উল্লেখ করে উদ্দীপকের সাথে চরিত্রের মিল-অমিল তুলনা করুন।',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · বোর্ড MCQ অনুশীলন',
        heading: 'বাছাইকৃত বোর্ড প্রশ্ন ও উত্তরমালা',
        content: [
          'প্রশ্ন: "বঙ্গবাণী" কবিতায় কবি কাদের প্রতি তীব্র ক্ষোভ প্রকাশ করেছেন? উত্তর: যারা বাংলা ভাষাকে হীন জ্ঞান করে।',
          'প্রশ্ন: "কাকতাড়ুয়া" উপন্যাসের মূল চরিত্র বুধার বয়স কত? উত্তর: কিশোর বয়সী অকুতোভয় মুক্তিযোদ্ধা।',
        ],
        highlightTitle: 'Unlock Full 224-Page Master Book',
        highlightBody: 'Complete SSC Bangla 1st Paper notes, 500+ solved MCQs, and 2018–2025 board CQs.',
      },
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 186,
    popularityRank: 6,
  },
  {
    id: 'ssc-physics-chemistry-note',
    title: 'SSC Physics & Chemistry Handnote',
    type: 'Handnote',
    category: 'school',
    classLabel: 'Class 9–10 (SSC)',
    classTags: ['school', 'ssc', 'class-9', 'class-10'],
    subjects: ['physics', 'chemistry', 'science'],
    price: 115,
    originalPrice: 165,
    pages: 240,
    fileSize: '15.6 MB',
    image: '/src/assets/images/book_hsc_physics_1795796452830.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Science Faculty',
    description:
      'Combined SSC Class 9–10 Physics and Chemistry handwritten formula sheets, mole concept drills, ray diagrams, and solved creative questions.',
    chapters: [
      'Physics: Motion, Force, Work-Energy & Light',
      'Physics: Electricity, Circuits & Magnetism',
      'Chemistry: Periodic Table, Chemical Bonds & Mole Concept',
      'Board CQ Math Solutions (2019–2025)',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · SSC Physics Ch 2: Motion',
        heading: 'গতির ৪টি মূল সমীকরণ ও গ্রাফ বিশ্লেষণ',
        content: [
          'সমত্বরণে গতিশীল বস্তুর অতিক্রান্ত দূরত্ব s = ut + ½at² এবং শেষবেগ v² = u² + 2as।',
          'বেগ-সময় (v-t) লেখচিত্রের ঢাল ত্বরণ নির্দেশ করে এবং লেখচিত্রের নিচের ক্ষেত্রফল মোট অতিক্রান্ত দূরত্ব দেয়।',
        ],
        highlightTitle: 'মুক্তভাবে পড়ন্ত বস্তুর সূত্র',
        highlightBody: 'v = gt   ·   h = ½gt²   ·   v² = 2gh  (আদিবেগ u = 0 ধরে)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · SSC Chemistry Ch 6: Mole Concept',
        heading: 'মোল, অ্যাভোগ্যাড্রো সংখ্যা ও শতকরা সংযুতি',
        content: [
          '১ মোল যেকোনো পদার্থে ৬.০২৩ × ১০²³টি অণু, পরমাণু বা আয়ন থাকে এবং প্রমাণ তাপমাত্রা ও চাপে (STP) ১ মোল গ্যাসের আয়তন ২২.৪ লিটার।',
          'মোল সংখ্যা n = W / M = N / NA = V(L) / 22.4 সূত্র দিয়ে সব গাণিতিক সমস্যা সহজেই সমাধান করা যায়।',
        ],
        highlightTitle: 'দ্রুত গাণিতিক রূপান্তর',
        highlightBody: 'S = (1000 × w) / (M × V_ml)  [মোলারিটি নির্ণয়ের শর্টকাট]',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Circuits & Ohm’s Law',
        heading: 'শ্রেণি ও সমান্তরাল বর্তনীর তুল্যরোধ',
        content: [
          'শ্রেণি সংযোগে প্রতিটি রোধের মধ্য দিয়ে একই তড়িৎ প্রবাহ চলে, আর সমান্তরাল সংযোগে প্রতিটি শাখায় বিভব পার্থক্য সমান থাকে।',
          'গৃহস্থালি বৈদ্যুতিক সংযোগে সব যন্ত্রপাতি সমান্তরাল বর্তনীতে যুক্ত থাকে যাতে প্রতিটি যন্ত্র ২২০ ভোল্ট পায়।',
        ],
        highlightTitle: 'তড়িৎ ক্ষমতা ও বিল হিসাব',
        highlightBody: 'বোর্ড ইউনিট (kWh) = (Watt × Hour × Days) / 1000',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Questions',
        heading: 'SSC বোর্ড পরীক্ষার কমন সৃজনশীল ধাপ',
        content: [
          'প্রশ্ন: ৪ গ্রাম হাইড্রোজেন গ্যাসে কতটি অণু রয়েছে? সমাধান: n = 4/2 = 2 মোল, অণুর সংখ্যা = 2 × 6.023×10²³ = 1.2046×10²⁴।',
          'উত্তরের শেষে একক লিখতে ভুললে ১ নম্বর কাটা যেতে পারে—প্রতিটি ধাপে সঠিক SI একক লিখুন।',
        ],
        highlightTitle: 'Unlock Full 240-Page Handnote',
        highlightBody: 'All SSC Physics & Chemistry chapters with neat circuit/ray diagrams & board solutions.',
      },
    ],
    rating: 4.8,
    reviewCount: 152,
    popularityRank: 8,
  },
  {
    id: 'hsc-chemistry-master',
    title: 'HSC Chemistry Master',
    type: 'Ebook',
    category: 'college',
    classLabel: 'Class 11–12 (HSC)',
    classTags: ['college', 'hsc', 'class-11', 'class-12'],
    subjects: ['chemistry'],
    price: 145,
    originalPrice: 195,
    pages: 276,
    fileSize: '17.9 MB',
    image: '/src/assets/images/book_hsc_physics_1795796452830.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Chemistry Cell',
    description:
      'Complete HSC Chemistry 1st & 2nd paper Master Book featuring organic reaction flowcharts, titration math shortcuts, and board CQ solutions.',
    chapters: [
      '1st Paper: Qualitative Chemistry & Periodic Properties',
      '1st Paper: Chemical Changes, Kp-Kc & pH Calculations',
      '2nd Paper: Organic Chemistry Mechanisms & Conversions',
      '2nd Paper: Quantitative Chemistry & Electrochemistry',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Organic Chemistry Conversions',
        heading: 'বেনজিন ও অ্যালকেনের প্রধান বিক্রিয়া চক্র',
        content: [
          'অ্যালকিন ও অ্যালকাইন থেকে ওজোনোলাইসিস বিক্রিয়ার মাধ্যমে কার্বনিল যৌগ (অ্যালডিহাইড ও কিটোন) প্রস্তুত করা হয়।',
          'মার্কনিকভ নীতি অনুযায়ী অপ্রতিসম অ্যালকিনে HX সংযোজনে H পরমাণু বেশি হাইড্রোজেনযুক্ত কার্বনে যুক্ত হয়।',
        ],
        highlightTitle: 'হ্যালোফর্ম শনাক্তকরণ পরীক্ষা',
        highlightBody: 'CH₃-CO- বা CH₃-CH(OH)- মূলকযুক্ত যৌগ I₂ + NaOH এর সাথে হলুদ CHI₃ অধঃক্ষেপ দেয়।',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Chemical Equilibrium',
        heading: 'Kp ও Kc এর সম্পর্ক এবং লা-শাতেলিয়ার নীতি',
        content: [
          'গ্যাসীয় বিক্রিয়ায় Kp = Kc (RT)^Δn যেখানে Δn হলো উৎপাদের মোল সংখ্যা বিয়োগ বিক্রিয়কের মোল সংখ্যা।',
          'তাপোৎপাদী বিক্রিয়ায় তাপমাত্রা বাড়ালে সাম্যাবস্থা বামদিকে সরে যায় এবং উৎপাদের পরিমাণ হ্রাস পায়।',
        ],
        highlightTitle: 'বোর্ড গাণিতিক টিপস',
        highlightBody: 'R = 0.0821 L·atm·mol⁻¹·K⁻¹ (Kp-Kc অঙ্কে সর্বদা লিটার-অ্যাটমস্ফিয়ার একক ব্যবহার করুন)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Qualitative Chemistry',
        heading: 'দ্রাব্যতা গুণফল (Ksp) ও অধঃক্ষেপণ শর্ত',
        content: [
          'যদি কোনো দ্রবণে আয়নিক গুণফল Kip > Ksp হয়, তবেই কেবল দ্রবণ থেকে লবণের অধঃক্ষেপ পড়বে।',
          'সমআয়ন প্রভাবের কারণে মৃদু তড়িৎ বিশ্লেষ্য লবণের দ্রাব্যতা হ্রাস পায়।',
        ],
        highlightTitle: 'দ্রাব্যতা সূত্র সংক্ষেপ',
        highlightBody: 'AB লবণের Ksp = S²   ·   AB₂ লবণের Ksp = 4S³   ·   A₂B₃ লবণের Ksp = 108S⁵',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Archive',
        heading: 'উদ্দীপকের টাইট্রেশন ও বিশুদ্ধতা নির্ণয়',
        content: [
          'জারণ-বিজারণ টাইট্রেশনে KMnO₄ স্ব-নির্দেশক হিসেবে কাজ করে এবং অম্লীয় মাধ্যমে Mn²⁺ আয়নে বিজারিত হয়।',
          'সমতা বিধান: a × V₁S₁ = b × V₂S₂ সমীকরণ দিয়ে দ্রুত আয়তন ও ঘনমাত্রা নির্ণয় করুন।',
        ],
        highlightTitle: 'Unlock Full 276-Page Master Book',
        highlightBody: 'Includes full organic chemistry roadmaps, 1st & 2nd paper notes, and board CQ bank.',
      },
    ],
    rating: 4.9,
    reviewCount: 164,
    popularityRank: 9,
  },
  {
    id: 'hsc-higher-math-handnote',
    title: 'HSC Higher Math Handnote',
    type: 'Handnote',
    category: 'college',
    classLabel: 'Class 11–12 (HSC)',
    classTags: ['college', 'hsc', 'class-11', 'class-12'],
    subjects: ['math'],
    price: 139,
    originalPrice: 189,
    pages: 256,
    fileSize: '16.5 MB',
    image: '/src/assets/images/book_ssc_math_1795796452882.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'BUET & DU Math Team',
    description:
      'Step-by-step HSC Higher Math 1st & 2nd paper handnote covering Matrix, Straight Line, Differentiation, Integration, Conics, and Mechanics.',
    chapters: [
      '1st Paper: Matrix, Determinants & Straight Lines',
      '1st Paper: Calculus — Differentiation & Integration',
      '2nd Paper: Complex Numbers, Conics & Inverse Trig',
      '2nd Paper: Statics & Dynamics Solved Problems',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Calculus: Differentiation',
        heading: 'লিমিট ও অন্তরীকরণের জরুরি সূত্রাবলি',
        content: [
          'অনির্ণেয় আকার 0/0 বা ∞/∞ আসলে ল’হসপিটাল (L’Hôpital) নিয়ম ব্যবহার করে লব ও হরকে আলাদাভাবে অন্তরীকরণ করলে MCQ সেকেন্ডেই সমাধান হয়।',
          'd/dx [f(g(x))] = f’(g(x)) · g’(x) চেইন রুল প্রতিটি জটিল ফাংশনে প্রযোজ্য।',
        ],
        highlightTitle: 'MCQ সুপার শর্টকাট',
        highlightBody: 'lim(x→0) (sin ax / bx) = a / b   ·   lim(x→0) (eᵃˣ - 1) / x = a',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Integration',
        heading: 'আংশিক সমাকলন (Integration by Parts) ও LIATE',
        content: [
          '∫ u dv = uv - ∫ v du প্রয়োগের সময় u নির্বাচনের ক্রম হলো LIATE: Logarithmic, Inverse Trig, Algebraic, Trig, Exponential।',
          '∫ eˣ [f(x) + f’(x)] dx = eˣ f(x) + c সূত্রটি বোর্ড ও এডমিশনে বহুল ব্যবহৃত।',
        ],
        highlightTitle: 'ক্ষেত্রফল নির্ণয় সূত্র',
        highlightBody: 'পরাবৃত্ত y² = 4ax এবং সরলরেখা y = mx দ্বারা আবদ্ধ ক্ষেত্রফল = (8a²) / (3m³)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Conics & Complex Numbers',
        heading: 'উপবৃত্ত ও অধিবৃত্তের উৎকেন্দ্রিকতা',
        content: [
          'উপবৃত্তের ক্ষেত্রে উৎকেন্দ্রিকতা 0 < e < 1 এবং অধিবৃত্তের ক্ষেত্রে e > 1 হয়।',
          'যেকোনো জটিল সংখ্যা z = x + iy এর আর্গুমেন্ট চতুর্ভাগ অনুযায়ী নির্ণয় করতে হয়।',
        ],
        highlightTitle: 'উপবৃত্তের উৎকেন্দ্রিকতা',
        highlightBody: 'e = √(1 - b²/a²)  (যখন a > b)   |   উপকেন্দ্র: (±ae, 0)',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Matrix & Straight Line',
        heading: 'ম্যাট্রিক্সের বিপরীত ও দুটি রেখার মধ্যবর্তী কোণ',
        content: [
          'একটি ২×২ ম্যাট্রিক্সের বিপরীত বের করতে মুখ্য কর্ণের উপাদান অদলবদল ও গৌণ কর্ণের চিহ্ন পরিবর্তন করে নির্ণায়ক দিয়ে ভাগ করুন।',
          'দুটি লম্ব রেখার ঢালের গুণফল সর্বদা m₁ × m₂ = -1।',
        ],
        highlightTitle: 'Unlock Full 256-Page Handnote',
        highlightBody: 'Complete calculus proof bank, conics diagrams, and solved HSC board questions.',
      },
    ],
    rating: 4.9,
    reviewCount: 173,
    popularityRank: 10,
  },
  {
    id: 'class-8-bangla-english-note',
    title: 'Class 6–8 Bangla & English Handnote',
    type: 'Handnote',
    category: 'school',
    classLabel: 'Class 6–8 (Secondary)',
    classTags: ['school', 'secondary', 'class-6', 'class-7', 'class-8'],
    subjects: ['bangla', 'english'],
    price: 65,
    originalPrice: 105,
    pages: 132,
    fileSize: '7.8 MB',
    image: '/src/assets/images/book_class8_science_1795856513547.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Junior Faculty',
    description:
      'Complete Junior Secondary (Class 6–8) Bangla grammar, essay outlines, English seen passages, tenses, and paragraph handbook.',
    chapters: [
      'বাংলা ব্যাকরণ: সন্ধি, সমাস, উপসর্গ ও বিরামচিহ্ন',
      'গদ্য-পদ্য ও সৃজনশীল লেখার নিয়ম',
      'English Grammar: Parts of Speech, Tense & Voice',
      'Paragraph, Dialogue & Application Writing Pack',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · বাংলা ব্যাকরণ: সন্ধি',
        heading: 'স্বরসন্ধি ও ব্যঞ্জনসন্ধির সহজ নিয়ম',
        content: [
          'সন্ধি অর্থ মিলন; পাশাপাশি অবস্থিত দুটি ধ্বনির মিলনকে সন্ধি বলে (যেমন: বিদ্যা + আলয় = বিদ্যালয়)।',
          'তৎসম শব্দে বিসর্গ সন্ধি মূলত ২ প্রকার: র-জাত বিসর্গ ও স-জাত বিসর্গ।',
        ],
        highlightTitle: 'গুরুত্বপূর্ণ উদাহরণ',
        highlightBody: 'পরি + ঈক্ষা = পরীক্ষা  ·  সম্ + সার = সংসার  ·  নমঃ + কার = নমস্কার',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · English Grammar',
        heading: '12 Tenses in One Easy Table',
        content: [
          'Present Indefinite expresses universal truths and daily habits; add -s/-es when the subject is 3rd person singular.',
          'Present Perfect links a past action with present relevance: Subject + has/have + V3.',
        ],
        highlightTitle: 'Quick Tense Check',
        highlightBody: 'Since / For + time -> Use Present Perfect or Perfect Continuous Tense.',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Guided Writing',
        heading: 'Paragraph Writing Structure for Full Marks',
        content: [
          'Start with a strong Topic Sentence, add 4–5 supporting facts/examples in the body, and finish with a clear concluding line.',
          'Keep paragraphs single-block and strictly within 120–150 words for Class 6–8 exams.',
        ],
        highlightTitle: 'High-Probability Topics',
        highlightBody: 'Tree Plantation · School Library · Winter Morning · Digital Learning',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Quiz',
        heading: 'অধ্যায়ভিত্তিক সংক্ষিপ্ত অনুশীলনী',
        content: [
          'প্রশ্ন: "নিজ + চয়" সন্ধি করলে কী হয়? উত্তর: নিশ্চয়।',
          'Change voice: "She writes a letter." -> "A letter is written by her."',
        ],
        highlightTitle: 'Unlock Full 132-Page Handnote',
        highlightBody: 'Includes complete Class 6–8 Bangla & English grammar sheets and model worksheets.',
      },
    ],
    rating: 4.8,
    reviewCount: 104,
    popularityRank: 11,
  },
  {
    id: 'primary-bangla-math-master',
    title: 'Primary Bangla & Math Master Book',
    type: 'Ebook',
    category: 'primary',
    classLabel: 'Class 1–5 (Primary)',
    classTags: ['primary'],
    subjects: ['bangla', 'math'],
    price: 59,
    originalPrice: 95,
    pages: 118,
    fileSize: '6.9 MB',
    image: '/src/assets/images/book_class8_science_1795856513547.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Primary Learning Studio',
    description:
      'Fun, illustrated Class 1–5 Primary Bangla and Math foundation guide with step-by-step arithmetic, fractions, word problems, and যুক্তবর্ণ drills.',
    chapters: [
      'যুক্তবর্ণ বিভাজন, বিপরীত শব্দ ও এককথায় প্রকাশ',
      'চার প্রক্রিয়া, গ.সা.গু ও ল.সা.গু সহজ সমাধান',
      'ভগ্নাংশ, দশমিক ও শতকরা কথার অঙ্ক',
      'প্রাথমিক বৃত্তি ও সমাপনী মডেল ওয়ার্কশিট',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · প্রাথমিক বাংলা',
        heading: 'যুক্তবর্ণ ভেঙে দেখানো ও বাক্য গঠন',
        content: [
          'ক্ষ = ক্ + ষ (শিক্ষা, পরীক্ষা); জ্ঞ = জ্ + ঞ (জ্ঞান, বিজ্ঞান); হ্ম = হ্ + ম (ব্রাহ্মণ)।',
          'প্রতিটি যুক্তবর্ণ দিয়ে অন্তত ২টি করে অর্থবহ শব্দ ও বাক্য তৈরি অনুশীলন করো।',
        ],
        highlightTitle: 'পরীক্ষায় কমন যুক্তবর্ণ',
        highlightBody: 'ক্ত (ক্+ত) · ন্তু (ন্+ত+ু) · ঞ্চ (ঞ্+চ) · ত্র (ত্+র)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · প্রাথমিক গণিত',
        heading: 'গ.সা.গু ও ল.সা.গু কথার অঙ্ক চেনার উপায়',
        content: [
          'প্রশ্নে "সর্বোচ্চ / বৃহত্তম / সর্বাধিক সমান ভাগে" উল্লেখ থাকলে গ.সা.গু (HCF) করতে হবে।',
          'প্রশ্নে "ন্যূনতম / ক্ষুদ্রতম / কত সময় পর একসাথে" উল্লেখ থাকলে ল.সা.গু (LCM) করতে হবে।',
        ],
        highlightTitle: 'সহজ উদাহরণ',
        highlightBody: '১২ ও ১৮ এর গ.সা.গু = ৬  |  ১২ ও ১৮ এর ল.সা.গু = ৩৬',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · ভগ্নাংশ ও শতকরা',
        heading: 'শতকরা ও গড় নির্ণয়ের সহজ পদ্ধতি',
        content: [
          'গড় = রাশিগুলোর যোগফল ÷ রাশিগুলোর সংখ্যা। যেমন ১০, ১৫, ২০ এর গড় = ৪৫ ÷ ৩ = ১৫।',
          'শতকরা অর্থ প্রতি ১০০-তে কত; কোনো ভগ্নাংশকে ১০০% দিয়ে গুণ করলে শতকরা পাওয়া যায়।',
        ],
        highlightTitle: 'সূত্র মনে রাখো',
        highlightBody: '১/২ = ৫০%  ·  ১/৪ = ২৫%  ·  ৩/৪ = ৭৫%  ·  ১/৫ = ২০%',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · অনুশীলন',
        heading: 'প্রাথমিক শ্রেণির কুইজ ও উত্তর',
        content: [
          'প্রশ্ন: ১ দিনে কত ঘণ্টা ও কত মিনিট? উত্তর: ২৪ ঘণ্টা বা ১,৪৪০ মিনিট।',
          'প্রশ্ন: "আকাশ" শব্দের ২টি সমার্থক শব্দ লেখো। উত্তর: গগন, আসমান।',
        ],
        highlightTitle: 'Unlock Full 118-Page Primary Book',
        highlightBody: 'Complete Class 1–5 Bangla & Math illustrated lessons and practice sheets.',
      },
    ],
    rating: 4.9,
    reviewCount: 142,
    popularityRank: 12,
  },
  {
    id: 'primary-english-science-note',
    title: 'Primary English & Science Handnote',
    type: 'Handnote',
    category: 'primary',
    classLabel: 'Class 1–5 (Primary)',
    classTags: ['primary'],
    subjects: ['english', 'science'],
    price: 55,
    originalPrice: 89,
    pages: 108,
    fileSize: '6.1 MB',
    image: '/src/assets/images/book_english_grammar_1795796453718.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Primary Learning Studio',
    description:
      'Colorful Class 1–5 Primary English vocabulary, WH-question drills, short paragraphs, and Primary Science diagrams.',
    chapters: [
      'English for Today: Seen Passages & WH-Questions',
      'Everyday Vocabulary, Rhymes & Sentence Making',
      'Primary Science: Living Things, Water Cycle & Health',
      'Practice Sheets for Class 3–5 Exams',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · WH-Questions Practice',
        heading: 'Who, What, Where, When & Why Rules',
        content: [
          'Use WHO for people, WHERE for places, WHEN for time, WHY for reason, and HOW for manner or quantity.',
          'Example: "Sima lives in Sylhet." -> "Where does Sima live?"',
        ],
        highlightTitle: 'Golden Rule',
        highlightBody: 'WH-word + Auxiliary (do/does/did/is/are) + Subject + Main Verb?',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Primary Science',
        heading: 'Water Cycle & Three States of Water',
        content: [
          'Water exists in three states: solid (ice), liquid (water), and gas (water vapor).',
          'Sun heat evaporates water from rivers and seas; clouds cool down and return water as rain.',
        ],
        highlightTitle: 'Key Science Terms',
        highlightBody: 'Evaporation (বাষ্পীভবন)  ->  Condensation (ঘনীভবন)  ->  Rainfall (বৃষ্টিপাত)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Balanced Diet',
        heading: 'Six Nutrients & Healthy Habits',
        content: [
          'A balanced diet contains Carbohydrates, Proteins, Fats, Vitamins, Minerals, and clean Water.',
          'Wash hands with soap before eating and drink safe boiled or filtered water every day.',
        ],
        highlightTitle: 'Vitamin Chart',
        highlightBody: 'Vitamin A: Carrots (Vision)  ·  Vitamin C: Lemon (Immunity)  ·  Vitamin D: Sunlight (Bones)',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Quiz',
        heading: 'Quick Primary English & Science Check',
        content: [
          'Translate: "আমার একটি সুন্দর বাগান আছে।" -> "I have a beautiful garden."',
          'Which gas do plants absorb during photosynthesis? -> Carbon dioxide (CO₂).',
        ],
        highlightTitle: 'Unlock Full 108-Page Handnote',
        highlightBody: 'Illustrated Class 1–5 English & Science notes with 200+ practice exercises.',
      },
    ],
    rating: 4.8,
    reviewCount: 98,
    popularityRank: 13,
  },
  {
    id: 'medical-biology-admission',
    title: 'Medical & Varsity Biology Master',
    type: 'Ebook',
    category: 'university',
    classLabel: 'University Admission',
    classTags: ['university', 'admission'],
    subjects: ['science'],
    price: 159,
    originalPrice: 220,
    pages: 294,
    fileSize: '19.8 MB',
    image: '/src/assets/images/book_university_admission_1795848773447.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'DMC & DU Biology Scholars',
    description:
      'Line-by-line HSC Biology admission master book for Medical, Dental, and Dhaka University Biology sections with mnemonics and 15-year question bank.',
    chapters: [
      'Botany: Cell Structure, Genetics & Plant Physiology',
      'Zoology: Human Blood, Digestion & Nervous System',
      'Scientific Names & High-Yield Mnemonics Chart',
      'Medical & DU Biology Archive (2011–2025)',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Zoology: Blood & Circulation',
        heading: 'লোহিত রক্তকণিকা, শ্বেতকণিকা ও রক্তের গ্রুপ',
        content: [
          'মানবদেহে RBC-এর গড় আয়ু ১২০ দিন এবং এতে হিমোগ্লোবিন নামক শ্বাসরঞ্জক থাকায় রক্ত লাল দেখায়।',
          'O- গ্রুপকে সর্বজনীন দাতা (Universal Donor) এবং AB+ গ্রুপকে সর্বজনীন গ্রহীতা (Universal Recipient) বলা হয়।',
        ],
        highlightTitle: 'মেডিকেল ভর্তি হাই-ইল্ড ফ্যাক্ট',
        highlightBody: 'রক্ত তঞ্চনের প্রধান প্রোটিন: ফাইব্রিনোজেন ও প্রোথ্রম্বিন  |  অ্যান্টিকোয়াগুল্যান্ট: হেপারিন',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Botany: Cell Organelles',
        heading: 'মাইটোকন্ড্রিয়া, ক্লোরোপ্লাস্ট ও রাইবোজোম',
        content: [
          'মাইটোকন্ড্রিয়াকে কোষের পাওয়ারহাউস বলে কারণ এখানে ক্রেবস চক্র ও ইলেকট্রন ট্রান্সপোর্ট চেইনের মাধ্যমে ATP উৎপন্ন হয়।',
          'আদিকোষে 70S এবং প্রকৃতকোষে 80S রাইবোজোম থাকে।',
        ],
        highlightTitle: 'একনজরে আবিষ্কারক',
        highlightBody: 'কোষ: রবার্ট হুক (১৬৬৫)  ·  নিউক্লিয়াস: রবার্ট ব্রাউন (১৮৩১)  ·  DNA ডাবল হেলিক্স: ওয়াটসন ও ক্রিক',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Genetics',
        heading: 'মেন্ডেলের ১ম ও ২য় সূত্রের ব্যতিক্রম অনুপাত',
        content: [
          'অসম্পূর্ণ প্রকটতা ও সমপ্রকটতায় F2 জনুর অনুপাত ৩:১ এর পরিবর্তে ১:২:১ হয়।',
          'এপিস্ট্যাসিসে অনুপাত ১৩:৩ বা ৯:৭ হতে পারে।',
        ],
        highlightTitle: 'অনুপাত সারণি',
        highlightBody: '১ম সূত্র: ৩:১  ·  অসম্পূর্ণ প্রকটতা: ১:২:১  ·  লিথাল জিন: ২:১  ·  পরিপূরক জিন: ৯:৭',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Archive',
        heading: 'মেডিকেল ও ঢাবি ভর্তি প্রশ্নোত্তর',
        content: [
          'প্রশ্ন: কোন ভিটামিন রক্ত জমাট বাঁধতে সাহায্য করে? উত্তর: ভিটামিন K।',
          'প্রশ্ন: মানবদেহের সবচেয়ে বড় গ্রন্থি কোনটি? উত্তর: যকৃত (Liver)।',
        ],
        highlightTitle: 'Unlock Full 294-Page Master Book',
        highlightBody: 'Includes all Gazi Azmal & Abul Hasan highlights, mnemonics, and solved archives.',
      },
    ],
    rating: 4.9,
    reviewCount: 214,
    popularityRank: 14,
  },
  {
    id: 'gst-admission-question-bank',
    title: 'GST & Varsity Math-English Bank',
    type: 'PDF Note',
    category: 'university',
    classLabel: 'University Admission',
    classTags: ['university', 'admission'],
    subjects: ['math', 'english'],
    price: 149,
    originalPrice: 210,
    pages: 268,
    fileSize: '18.1 MB',
    image: '/src/assets/images/book_university_admission_1795848773447.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Admission Scholars Hub',
    description:
      'Complete GST 24-University Cluster, JU, RU & CU Admission solved question bank for Math, English, and Analytical Reasoning.',
    chapters: [
      'Higher Math Rapid MCQ Shortcuts (No Calculator)',
      'Admission English: Idioms, Analogies & Prepositions',
      'GST & RU/JU Past 10 Years Solved Sets',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Rapid Admission Math',
        heading: 'বৃত্ত ও সরলরেখার ১০-সেকেন্ড শর্টকাট',
        content: [
          'x² + y² + 2gx + 2fy + c = 0 বৃত্তটি x-অক্ষকে স্পর্শ করলে g² = c এবং y-অক্ষকে স্পর্শ করলে f² = c হয়।',
          'অন্তঃস্থ ও বহিঃস্থ স্পর্শকের ক্ষেত্রে কেন্দ্রদ্বয়ের দূরত্ব যথাক্রমে |r₁ - r₂| এবং (r₁ + r₂) সমান হয়।',
        ],
        highlightTitle: 'শর্টকাট ফর্মুলা',
        highlightBody: 'ax + by + c = 0 রেখার লম্ব দূরত্ব d = |ax₁ + by₁ + c| / √(a² + b²)',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Admission English',
        heading: 'High-Frequency Appropriate Prepositions',
        content: [
          'Abide BY (rules), Abstain FROM (bad habits), Accused OF (crime), Acquit OF (charge).',
          'Look FORWARD TO + (Verb + ing), With a VIEW TO + (Verb + ing), Insist ON + (Verb + ing).',
        ],
        highlightTitle: 'DU / GST Favorite',
        highlightBody: 'Prefer A TO B   ·   Senior / Junior / Prior TO   ·   Die OF (disease) / Die FROM (over-eating)',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Analytical Drills',
        heading: 'ধারা ও সেট সমস্যার দ্রুত সমাধান',
        content: [
          'ভেনচিত্রের মাধ্যমে n(A ∪ B) = n(A) + n(B) - n(A ∩ B) ব্যবহার করে ১০ সেকেন্ডে জরিপ প্রশ্ন সমাধান করা যায়।',
          'প্রথম n সংখ্যক স্বাভাবিক সংখ্যার বর্গের সমষ্টি = n(n+1)(2n+1) / 6।',
        ],
        highlightTitle: 'Time-Saving Tip',
        highlightBody: 'অপশন টেস্ট (Back-solving) পদ্ধতিতে অনেক বীজগণিতীয় MCQ হিসাব ছাড়াই মিলিয়ে ফেলা যায়।',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Set',
        heading: 'GST ক ও খ ইউনিট মডেল প্রশ্ন',
        content: [
          'Q: Synonym of "Benevolent"? Ans: Kind / Charitable.',
          'Q: ∫₀^(π/2) sin²x dx = ? Ans: π / 4.',
        ],
        highlightTitle: 'Unlock Full 268-Page PDF Bank',
        highlightBody: 'Get solved archives for GST, JU, RU, and CU with detailed explanations.',
      },
    ],
    rating: 4.8,
    reviewCount: 168,
    popularityRank: 15,
  },
  {
    id: 'bank-job-math-english',
    title: 'Bank Job & NTRCA Math-English Digest',
    type: 'Ebook',
    category: 'job-prep',
    classLabel: 'BCS & Govt Jobs',
    classTags: ['job-prep', 'bcs'],
    subjects: ['math', 'english'],
    price: 165,
    originalPrice: 240,
    pages: 310,
    fileSize: '20.4 MB',
    image: '/src/assets/images/book_bcs_guide_1795796453919.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Career & Cadre Cell',
    description:
      'Focused Bangladesh Bank AD, Combined Bank, and NTRCA quantitative aptitude, English translation, focus writing, and recent question bank.',
    chapters: [
      'Bank Math: Profit-Loss, Interest, Ratio & Time-Work',
      'English Grammar, Comprehension & Translation',
      'Focus Writing & Banking Terminology Pack',
      'BB AD & Combined Bank Solved Archive',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · Bank Quantitative Math',
        heading: 'শতকরা, লাভ-ক্ষতি ও চক্রবৃদ্ধি মুনাফা',
        content: [
          'ক্রয়মূল্য ও বিক্রয়মূল্যের অনুপাত দিয়ে শতাংশ লাভ-ক্ষতির অঙ্ক ভগ্নাংশ ছাড়াই দ্রুত করা যায়।',
          'সম্মিলিত কাজের ক্ষেত্রে ১ দিনে সম্পন্ন অংশ যোগ করে মোট সময় উল্টিয়ে বের করা সবচেয়ে নির্ভরযোগ্য পদ্ধতি।',
        ],
        highlightTitle: 'দ্রুত মুনাফা সূত্র',
        highlightBody: 'I = Pnr   |   Compound Amount A = P(1 + r)ⁿ   |   Rule of 72: Double time ≈ 72 / r%',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · Bank English Translation',
        heading: 'অর্থনৈতিক ও ব্যাংকিং পরিভাষা ও অনুবাদ',
        content: [
          'Inflation = মুদ্রাস্ফীতি; Fiscal Policy = রাজস্ব নীতি; Remittance = প্রবাসী আয়; Non-performing Loan = খেলাপি ঋণ।',
          'বাংলা থেকে ইংরেজি অনুবাদের সময় Subject + Verb + Object কাঠামোর সাথে সঠিক Tense মিলিয়ে লিখুন।',
        ],
        highlightTitle: 'Focus Writing Structure',
        highlightBody: 'Title -> Hook & Current Data -> 3 Analytical Paragraphs -> Policy Recommendations -> Conclusion',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · Written Math Prep',
        heading: 'Speed, Distance & Boat-Stream Problems',
        content: [
          'স্রোতের অনুকূলে বেগ = (নৌকার বেগ + স্রোতের বেগ) এবং প্রতিকূলে বেগ = (নৌকার বেগ - স্রোতের বেগ)।',
          'যদি দুটি ট্রেন বিপরীত দিক থেকে আসে, আপেক্ষিক বেগ হলো তাদের নিজ নিজ বেগের যোগফল।',
        ],
        highlightTitle: 'Unit Conversion',
        highlightBody: 'km/h থেকে m/s করতে × (5/18) এবং m/s থেকে km/h করতে × (18/5) গুণ করুন।',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Practice Question',
        heading: 'Combined Bank Exam Sample Drill',
        content: [
          'Problem: A sum doubles in 8 years at simple interest. What is the annual rate? Solution: 100 / 8 = 12.5%.',
          'Word Meaning: "Prudent" means wise and careful in decision-making.',
        ],
        highlightTitle: 'Unlock Full 310-Page Job Digest',
        highlightBody: 'Includes 40+ bank math templates, English focus writing essays & recent BB AD papers.',
      },
    ],
    rating: 4.9,
    reviewCount: 192,
    popularityRank: 16,
  },
  {
    id: 'govt-job-gk-bangla',
    title: 'Govt Job Bangla & GK Rapid Digest',
    type: 'Handbook',
    category: 'job-prep',
    classLabel: 'BCS & Govt Jobs',
    classTags: ['job-prep', 'bcs'],
    subjects: ['bangla', 'gk'],
    price: 129,
    originalPrice: 185,
    pages: 215,
    fileSize: '13.9 MB',
    image: '/src/assets/images/book_bcs_guide_1795796453919.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Career & Cadre Cell',
    description:
      'High-yield Bangla literature, grammar, Bangladesh affairs, liberation war timeline, and international current GK digest for BCS, Primary Teacher & Ministry exams.',
    chapters: [
      'বাংলা সাহিত্য: প্রাচীন, মধ্য ও আধুনিক যুগ',
      'বাংলা ব্যাকরণ: বানান শুদ্ধি, সমাস ও কারক',
      'বাংলাদেশ বিষয়াবলি ও সংবিধানের জরুরি অনুচ্ছেদ',
      'আন্তর্জাতিক সংস্থা, পুরস্কার ও সাম্প্রতিক GK',
    ],
    previewPages: [
      {
        pageNumber: 1,
        chapterTag: 'Page 1 · বাংলা বানান শুদ্ধি',
        heading: 'বিসিএস ও প্রাইমারি পরীক্ষার কমন বানান',
        content: [
          'সঠিক বানান: সমীচীন, মধুসূদন, গীতাঞ্জলি, মুহূর্ত, পিপীলিকা, সান্ত্বনা, অদ্যাপি, দারিদ্র্য (বা দরিদ্রতা)।',
          'স্ত্রীবাচক ও জাতিবাচক শব্দে সাধারণত দীর্ঘ ঈ-কারের পরিবর্তে হ্রস্ব ই-কার ব্যবহৃত হয়।',
        ],
        highlightTitle: 'বাংলা একাডেমি বানান নিয়ম',
        highlightBody: 'অদ্ভুত (হ্রস্ব উ)  ·  দুরবস্থা (দুরাবস্থা নয়)  ·  স্বায়ত্তশাসন  ·  ন্যূনতম',
      },
      {
        pageNumber: 2,
        chapterTag: 'Page 2 · বাংলাদেশ বিষয়াবলি',
        heading: 'মুক্তিযুদ্ধের সেক্টর ও গুরুত্বপূর্ণ তারিখ',
        content: [
          '১৯৭১ সালের ১০ এপ্রিল মুজিবনগর সরকার গঠিত হয় এবং ১৭ এপ্রিল মেহেরপুরের বৈদ্যনাথতলায় শপথ গ্রহণ করে।',
          'মুক্তিযুদ্ধে বাংলাদেশকে ১১টি সেক্টরে বিভক্ত করা হয়েছিল; ১০ নম্বর সেক্টর ছিল নৌ-সেক্টর।',
        ],
        highlightTitle: 'বীরশ্রেষ্ঠ স্মরণিকা',
        highlightBody: 'মোট ৭ জন বীরশ্রেষ্ঠ; সর্বপ্রথম শহীদ হন মুন্সি আব্দুর রউফ এবং সর্বশেষ শহীদ ক্যাপ্টেন মহিউদ্দিন জাহাঙ্গীর।',
      },
      {
        pageNumber: 3,
        chapterTag: 'Page 3 · আন্তর্জাতিক বিষয়াবলি',
        heading: 'জাতিসংঘ ও প্রধান আন্তর্জাতিক সংস্থার সদর দপ্তর',
        content: [
          'জাতিসংঘ (UN) প্রতিষ্ঠিত হয় ২৪ অক্টোবর ১৯৪৫ সালে; সদর দপ্তর নিউইয়র্ক ও আন্তর্জাতিক আদালত (ICJ) হেগ-এ অবস্থিত।',
          'ইউনেস্কো (UNESCO) প্যারিস, বিশ্ব স্বাস্থ্য সংস্থা (WHO) জেনেভা এবং IMF ও বিশ্বব্যাংক ওয়াশিংটন ডিসিতে অবস্থিত।',
        ],
        highlightTitle: 'চাকরি পরীক্ষায় কমন GK',
        highlightBody: '১৯৯৯ সালের ১৭ নভেম্বর UNESCO ২১শে ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস ঘোষণা করে।',
      },
      {
        pageNumber: 4,
        chapterTag: 'Page 4 · Rapid Revision Quiz',
        heading: 'বিসিএস ও মন্ত্রণালয় মডেল প্রশ্নোত্তর',
        content: [
          'প্রশ্ন: "কবর" নাটকের রচয়িতা কে? উত্তর: মুনীর চৌধুরী (১৯৫৩)।',
          'প্রশ্ন: বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি? উত্তর: সেন্টমার্টিন (নারিকেল জিঞ্জিরা)।',
        ],
        highlightTitle: 'Unlock Full 215-Page Handbook',
        highlightBody: 'Complete Bangla + Bangladesh & Global GK capsule for BCS, Primary & Govt exams.',
      },
    ],
    rating: 4.8,
    reviewCount: 147,
    popularityRank: 17,
  },
];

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
