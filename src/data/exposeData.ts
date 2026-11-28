export type PageId =
  | 'home'
  | 'ebooks'
  | 'academic'
  | 'admission'
  | 'jobs'
  | 'model-test'
  | 'free-resources'
  | 'contact'
  | 'elementor-export';

export type CategoryKey =
  | 'all'
  | 'school'
  | 'college'
  | 'university'
  | 'medical'
  | 'engineering'
  | 'job-prep';

export interface CategoryItem {
  id: Exclude<CategoryKey, 'all'>;
  title: string;
  subtitle: string;
  bgClass: string;
  iconColorClass: string;
  iconName: 'school' | 'college' | 'university' | 'medical' | 'engineering' | 'job';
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
  categoryTag: 'ssc-hsc' | 'admission' | 'medical-eng' | 'job-prep' | 'english-gk';
  title: string;
  subtitle: string;
  durationMinutes: number;
  totalMarks: number;
  questions: QuizQuestion[];
}

export const HERO_STUDENT_IMAGE = '/src/assets/images/hero_banner_clean_1795801716209.jpg';
export const EBOOK_HERO_IMAGE = '/src/assets/images/ebook_hero_student_1795848772296.jpg';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'school',
    title: 'School',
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
    id: 'medical',
    title: 'Medical',
    subtitle: 'Admission',
    bgClass: 'bg-[#FEF2F2]',
    iconColorClass: 'text-[#DC2626]',
    iconName: 'medical',
  },
  {
    id: 'engineering',
    title: 'Engineering',
    subtitle: 'Admission',
    bgClass: 'bg-[#FFFBEB]',
    iconColorClass: 'text-[#D97706]',
    iconName: 'engineering',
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
    image: '/src/assets/images/book_ssc_math_1795796452882.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'Expose Junior Faculty',
    description:
      'Color-coded Class 8 handwritten notes covering every NCTB chapter, diagram practice, and chapter-end MCQ worksheets.',
    chapters: [
      'Classification of Living Things & Cell Division',
      'Chemical Reactions, Acid-Base & Light',
      'Class 8 Algebra, Patterns & Circle Theorems',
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
    rating: 4.9,
    reviewCount: 205,
    popularityRank: 5,
  },
  {
    id: 'medical-biology-master',
    title: 'Medical Biology & GK Handnote',
    type: 'Handnote',
    category: 'medical',
    classLabel: 'Medical Admission',
    price: 159,
    originalPrice: 220,
    pages: 295,
    fileSize: '19.6 MB',
    image: '/src/assets/images/book_medical_biology_1795848772781.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'DMC Mentors Circle',
    description:
      'Line-by-line highlighted Botany & Zoology handnotes from Gazi Azmal & Abul Hasan sir books, plus Medical GK and English.',
    chapters: [
      'Botany: Cell Biology, Plant Physiology & Genetics',
      'Zoology: Human Systems & Comparison Tables',
      'Medical GK & English 1,500 Practice Questions',
    ],
    rating: 4.9,
    reviewCount: 229,
    popularityRank: 6,
  },
  {
    id: 'buet-engineering-archive',
    title: 'BUET & Engineering Math Handnote',
    type: 'PDF Bundle',
    category: 'engineering',
    classLabel: 'Engineering Admission',
    price: 189,
    originalPrice: 260,
    pages: 348,
    fileSize: '24.1 MB',
    image: '/src/assets/images/book_ssc_math_1795796452882.jpg',
    accentBg: 'bg-[#F3F6FA]',
    author: 'BUETian Editorial Team',
    description:
      'Step-by-step written problem solving notes for BUET, CKRUET, and IUT covering Calculus, Conics, Mechanics, and Electrostatics.',
    chapters: [
      'Differential & Integral Calculus Mastery',
      'Conics, Straight Lines & Complex Numbers',
      'BUET Written Question Bank with Diagrams',
    ],
    rating: 4.8,
    reviewCount: 154,
    popularityRank: 8,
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
    id: 'adm-med-2026',
    kind: 'admission',
    title: 'Medical Admission Circular 2026-27',
    organization: 'Directorate General of Medical Education (DGME)',
    date: 'Nov 08, 2026',
    deadline: 'Dec 12, 2026',
    vacancies: '5,380 Govt Seats',
    location: 'Nationwide',
    salaryOrSeats: '37 Govt & 67 Private Medical Colleges',
    qualification: 'SSC + HSC Biology GPA 4.00, Combined GPA 9.00',
    category: 'Medical Admission',
    summary:
      'MBBS Admission Test notice for government and private medical colleges across Bangladesh. Admit card download opens 5 days prior to exam.',
    applyUrl: 'https://dgme.teletalk.com.bd',
  },
  {
    id: 'adm-eng-2026',
    kind: 'admission',
    title: 'Engineering Admission 2026-27',
    organization: 'BUET / CKRUET Central Admission Committee',
    date: 'Nov 05, 2026',
    deadline: 'Dec 09, 2026',
    vacancies: '4,530 Seats',
    location: 'Dhaka, Chattogram, Khulna, Rajshahi',
    salaryOrSeats: 'CSE, EEE, Civil, Mechanical & Architecture',
    qualification: 'HSC GPA 5.00 with 92%+ in Physics, Chemistry, Higher Math',
    category: 'Engineering Admission',
    summary:
      'Preliminary and Final Written Admission circular for undergraduate engineering and architecture programs.',
    applyUrl: 'https://ugadmission.buet.ac.bd',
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
    classLabel: 'University & Medical',
    format: 'PDF Handbook',
    size: '1.6 MB',
    downloads: 13450,
    summary: 'Complete guide to DU, GST, Medical, and BUET eligibility criteria, marks distribution, and 90-day study plan.',
    contentPreview: [
      'DU Ka/Kha/Ga & GST Unit Marks Breakdown',
      'Medical 100-Mark MCQ + GPA Calculation Formula',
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
    id: 'test-medical-eng',
    categoryTag: 'medical-eng',
    title: 'Medical & Engineering Admission Mock',
    subtitle: 'Biology, Organic Chemistry & Calculus Rapid Sprint',
    durationMinutes: 5,
    totalMarks: 5,
    questions: [
      {
        id: 'mq1',
        question: 'Which blood group is known as the universal donor for red blood cells?',
        options: ['AB+', 'O-', 'O+', 'A-'],
        correctIndex: 1,
        explanation: 'O-negative RBCs lack A, B, and Rh antigens, minimizing transfusion reactions.',
      },
      {
        id: 'mq2',
        question: 'What is the hybridization of carbon atoms in benzene (C₆H₆)?',
        options: ['sp', 'sp²', 'sp³', 'dsp²'],
        correctIndex: 1,
        explanation: 'Each carbon in benzene forms 3 sigma bonds and 1 delocalized pi bond, giving sp² hybridization.',
      },
      {
        id: 'mq3',
        question: 'Evaluate ∫₀^(π/2) cos(x) dx:',
        options: ['0', '1', '-1', 'π/2'],
        correctIndex: 1,
        explanation: 'The antiderivative is sin(x); sin(π/2) - sin(0) = 1 - 0 = 1.',
      },
      {
        id: 'mq4',
        question: 'Which vitamin deficiency causes scurvy?',
        options: ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'],
        correctIndex: 2,
        explanation: 'Vitamin C (ascorbic acid) is essential for collagen synthesis; deficiency causes scurvy.',
      },
      {
        id: 'mq5',
        question: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. Equivalent resistance is:',
        options: ['9 Ω', '4.5 Ω', '2 Ω', '1.5 Ω'],
        correctIndex: 2,
        explanation: 'R_eq = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.',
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
