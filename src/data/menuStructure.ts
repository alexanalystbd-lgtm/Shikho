import { CategoryKey, PageId } from './exposeData';

export interface MenuSubChild {
  label: string;
  page: PageId;
  category?: CategoryKey;
  search?: string;
}

export interface MenuSubItem {
  label: string;
  page: PageId;
  category?: CategoryKey;
  search?: string;
  badge?: string;
  children?: MenuSubChild[];
}

export interface TopMenuItem {
  id: string;
  label: string;
  page: PageId;
  category?: CategoryKey;
  items?: MenuSubItem[];
}

export const MAIN_MENU_STRUCTURE: TopMenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    page: 'home',
  },
  {
    id: 'ebooks',
    label: 'Ebooks',
    page: 'ebooks',
    items: [
      { label: 'Notes Bundles & Combo Packs', page: 'ebooks', category: 'all', search: 'bundles' },
      { label: 'Primary & Secondary Ebooks', page: 'ebooks', category: 'school' },
      { label: 'SSC & HSC Preparation', page: 'ebooks', category: 'college' },
      { label: 'University Admission', page: 'ebooks', category: 'university' },
      { label: 'BCS Preparation', page: 'ebooks', category: 'job-prep', search: 'BCS' },
      { label: 'Bank Job Preparation', page: 'ebooks', category: 'job-prep' },
      { label: 'Government Job Preparation', page: 'ebooks', category: 'job-prep' },
      { label: 'Private Job Preparation', page: 'ebooks', category: 'job-prep' },
      { label: 'English Learning', page: 'ebooks', category: 'all', search: 'English' },
      { label: 'General Knowledge', page: 'ebooks', category: 'job-prep' },
    ],
  },
  {
    id: 'academic',
    label: 'Academic',
    page: 'academic',
    category: 'school',
    items: [
      {
        label: 'Primary (Class 1–5)',
        page: 'academic',
        category: 'primary',
        search: 'class-1',
        children: [
          { label: 'Class 1', page: 'academic', category: 'primary', search: 'class-1' },
          { label: 'Class 2', page: 'academic', category: 'primary', search: 'class-2' },
          { label: 'Class 3', page: 'academic', category: 'primary', search: 'class-3' },
          { label: 'Class 4', page: 'academic', category: 'primary', search: 'class-4' },
          { label: 'Class 5', page: 'academic', category: 'primary', search: 'class-5' },
        ],
      },
      {
        label: 'Secondary (Class 6–10)',
        page: 'academic',
        category: 'school',
        search: 'class-6',
        children: [
          { label: 'Class 6', page: 'academic', category: 'school', search: 'class-6' },
          { label: 'Class 7', page: 'academic', category: 'school', search: 'class-7' },
          { label: 'Class 8', page: 'academic', category: 'school', search: 'class-8' },
          { label: 'Class 9', page: 'academic', category: 'school', search: 'class-9' },
          { label: 'Class 10', page: 'academic', category: 'school', search: 'class-10' },
        ],
      },
      {
        label: 'College (Class 11–12)',
        page: 'academic',
        category: 'college',
        search: 'class-11',
        children: [
          { label: 'Class 11', page: 'academic', category: 'college', search: 'class-11' },
          { label: 'Class 12', page: 'academic', category: 'college', search: 'class-12' },
        ],
      },
      { label: 'SSC Resources', page: 'academic', category: 'school', search: 'ssc' },
      { label: 'HSC Resources', page: 'academic', category: 'college', search: 'hsc' },
    ],
  },
  {
    id: 'admission',
    label: 'Admission',
    page: 'admission',
    category: 'university',
    items: [
      { label: 'University Admission', page: 'admission', category: 'university', search: 'university' },
      { label: 'College Admission', page: 'admission', category: 'college', search: 'college' },
      { label: 'School Admission', page: 'admission', category: 'school', search: 'school' },
      { label: 'Admission Circular', page: 'admission', search: 'circulars' },
      { label: 'Admission Result', page: 'admission', search: 'results' },
      { label: 'Admission Guidelines', page: 'admission', search: 'guidelines' },
    ],
  },
  {
    id: 'jobs',
    label: 'Job Circular',
    page: 'jobs',
    items: [
      { label: 'Government Jobs', page: 'jobs', search: 'Govt' },
      { label: 'Private Jobs', page: 'jobs', search: 'Private' },
      { label: 'Remote Jobs', page: 'jobs', search: 'Remote' },
    ],
  },
  {
    id: 'model-test',
    label: 'Model Test',
    page: 'model-test',
    items: [
      { label: 'SSC Model Test', page: 'model-test', search: 'ssc-hsc' },
      { label: 'HSC Model Test', page: 'model-test', search: 'ssc-hsc' },
      { label: 'University Admission Test', page: 'model-test', search: 'admission' },
      { label: 'BCS Model Test', page: 'model-test', search: 'job-prep' },
      { label: 'Bank Job Test', page: 'model-test', search: 'job-prep' },
      { label: 'English Test', page: 'model-test', search: 'english-gk' },
      { label: 'General Knowledge Test', page: 'model-test', search: 'english-gk', badge: 'Phase 2' },
    ],
  },
  {
    id: 'free-resources',
    label: 'Free Resources',
    page: 'free-resources',
    items: [
      { label: 'Free PDF Notes', page: 'free-resources', search: 'Free PDF Notes' },
      { label: 'Free Ebooks', page: 'free-resources', search: 'Free Ebooks' },
      { label: 'Previous Year Questions', page: 'free-resources', search: 'Previous Year Questions' },
      { label: 'Exam Suggestions', page: 'free-resources', search: 'Exam Suggestions' },
      { label: 'Syllabus', page: 'free-resources', search: 'Syllabus & Suggestion' },
      { label: 'Study Materials', page: 'free-resources', search: 'Study Materials' },
      { label: 'Job Preparation Resources', page: 'free-resources', search: 'Study Materials' },
      { label: 'Admission Preparation Resources', page: 'free-resources', search: 'Admission Preparation Resources' },
    ],
  },
];
