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
    page: 'ebooks',
    category: 'school',
    items: [
      { label: 'Class 6', page: 'ebooks', category: 'school' },
      { label: 'Class 7', page: 'ebooks', category: 'school' },
      { label: 'Class 8', page: 'ebooks', category: 'school', search: 'Class 8' },
      {
        label: 'Class 9',
        page: 'ebooks',
        category: 'school',
        children: [
          { label: 'Science', page: 'ebooks', category: 'school' },
          { label: 'Humanities', page: 'ebooks', category: 'school' },
          { label: 'Business Studies', page: 'ebooks', category: 'school' },
        ],
      },
      {
        label: 'Class 10',
        page: 'ebooks',
        category: 'school',
        children: [
          { label: 'Science', page: 'ebooks', category: 'school', search: 'SSC' },
          { label: 'Humanities', page: 'ebooks', category: 'school' },
          { label: 'Business Studies', page: 'ebooks', category: 'school' },
        ],
      },
      {
        label: 'Class 11',
        page: 'ebooks',
        category: 'college',
        children: [
          { label: 'Science', page: 'ebooks', category: 'college', search: 'HSC' },
          { label: 'Humanities', page: 'ebooks', category: 'college' },
          { label: 'Business Studies', page: 'ebooks', category: 'college' },
        ],
      },
      {
        label: 'Class 12',
        page: 'ebooks',
        category: 'college',
        children: [
          { label: 'Science', page: 'ebooks', category: 'college', search: 'HSC' },
          { label: 'Humanities', page: 'ebooks', category: 'college' },
          { label: 'Business Studies', page: 'ebooks', category: 'college' },
        ],
      },
      { label: 'SSC Resources', page: 'ebooks', category: 'school', search: 'SSC' },
      { label: 'HSC Resources', page: 'ebooks', category: 'college', search: 'HSC' },
    ],
  },
  {
    id: 'admission',
    label: 'Admission',
    page: 'ebooks',
    category: 'university',
    items: [
      { label: 'University Admission', page: 'ebooks', category: 'university' },
      { label: 'Medical Admission', page: 'ebooks', category: 'medical' },
      { label: 'Engineering Admission', page: 'ebooks', category: 'engineering' },
      { label: 'College Admission', page: 'ebooks', category: 'college' },
      { label: 'School Admission', page: 'ebooks', category: 'school' },
      { label: 'Admission Circular', page: 'jobs', search: 'Admission' },
      { label: 'Admission Result', page: 'jobs', search: 'Admission' },
      { label: 'Admission Guidelines', page: 'free-resources' },
    ],
  },
  {
    id: 'jobs',
    label: 'Job Circular',
    page: 'jobs',
    items: [
      { label: 'Government Jobs', page: 'jobs', search: 'Govt' },
      { label: 'Private Jobs', page: 'jobs' },
      { label: 'Remote Jobs', page: 'jobs' },
    ],
  },
  {
    id: 'model-test',
    label: 'Model Test',
    page: 'model-test',
    items: [
      { label: 'SSC Model Test', page: 'model-test' },
      { label: 'HSC Model Test', page: 'model-test' },
      { label: 'University Admission Test', page: 'model-test' },
      { label: 'Medical Admission Test', page: 'model-test' },
      { label: 'Engineering Admission Test', page: 'model-test' },
      { label: 'BCS Model Test', page: 'model-test' },
      { label: 'Bank Job Test', page: 'model-test' },
      { label: 'English Test', page: 'model-test' },
      { label: 'General Knowledge Test', page: 'model-test', badge: 'Phase 2' },
    ],
  },
  {
    id: 'free-resources',
    label: 'Free Resources',
    page: 'free-resources',
    items: [
      { label: 'Free PDF Notes', page: 'free-resources' },
      { label: 'Free Ebooks', page: 'free-resources' },
      { label: 'Previous Year Questions', page: 'free-resources' },
      { label: 'Exam Suggestions', page: 'free-resources' },
      { label: 'Syllabus', page: 'free-resources' },
      { label: 'Study Materials', page: 'free-resources' },
      { label: 'Job Preparation Resources', page: 'free-resources' },
      { label: 'Admission Preparation Resources', page: 'free-resources' },
    ],
  },
];
