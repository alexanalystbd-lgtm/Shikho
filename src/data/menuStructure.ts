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
      { label: 'Academic Ebooks', page: 'ebooks', category: 'school' },
      { label: 'SSC & HSC Preparation', page: 'ebooks', category: 'college' },
      { label: 'University Admission', page: 'ebooks', category: 'university' },
      { label: 'Medical Admission', page: 'ebooks', category: 'medical' },
      { label: 'Engineering Admission', page: 'ebooks', category: 'engineering' },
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
      { label: 'Class 6', page: 'academic', category: 'school', search: 'class-6' },
      { label: 'Class 7', page: 'academic', category: 'school', search: 'class-7' },
      { label: 'Class 8', page: 'academic', category: 'school', search: 'class-8' },
      {
        label: 'Class 9',
        page: 'academic',
        category: 'school',
        search: 'class-9',
        children: [
          { label: 'Science', page: 'academic', category: 'school', search: 'class-9:science' },
          { label: 'Humanities', page: 'academic', category: 'school', search: 'class-9:humanities' },
          { label: 'Business Studies', page: 'academic', category: 'school', search: 'class-9:business' },
        ],
      },
      {
        label: 'Class 10',
        page: 'academic',
        category: 'school',
        search: 'class-10',
        children: [
          { label: 'Science', page: 'academic', category: 'school', search: 'class-10:science' },
          { label: 'Humanities', page: 'academic', category: 'school', search: 'class-10:humanities' },
          { label: 'Business Studies', page: 'academic', category: 'school', search: 'class-10:business' },
        ],
      },
      {
        label: 'Class 11',
        page: 'academic',
        category: 'college',
        search: 'class-11',
        children: [
          { label: 'Science', page: 'academic', category: 'college', search: 'class-11:science' },
          { label: 'Humanities', page: 'academic', category: 'college', search: 'class-11:humanities' },
          { label: 'Business Studies', page: 'academic', category: 'college', search: 'class-11:business' },
        ],
      },
      {
        label: 'Class 12',
        page: 'academic',
        category: 'college',
        search: 'class-12',
        children: [
          { label: 'Science', page: 'academic', category: 'college', search: 'class-12:science' },
          { label: 'Humanities', page: 'academic', category: 'college', search: 'class-12:humanities' },
          { label: 'Business Studies', page: 'academic', category: 'college', search: 'class-12:business' },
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
      { label: 'Medical Admission', page: 'admission', category: 'medical', search: 'medical' },
      { label: 'Engineering Admission', page: 'admission', category: 'engineering', search: 'engineering' },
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
      { label: 'Medical Admission Test', page: 'model-test', search: 'medical-eng' },
      { label: 'Engineering Admission Test', page: 'model-test', search: 'medical-eng' },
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
