export interface CourseProgress {
  code: string;
  name: string;
  percentComplete: number;
  nextTask: string;
}

export const nextClass = {
  title: 'Data Structures & Algorithms',
  location: 'Engineering Hall, Room 402',
  instructor: 'Dr. Sarah Miller',
  startsIn: '45m',
};

export const activeCourses: CourseProgress[] = [
  { code: 'CS-301', name: 'Data Structures', percentComplete: 88, nextTask: 'Graph Theory Quiz' },
  { code: 'PHY-202', name: 'Physics II', percentComplete: 65, nextTask: 'Lab Report #4' },
  { code: 'MAT-303', name: 'Calculus III', percentComplete: 42, nextTask: 'Vector Fields' },
  { code: 'ART-110', name: 'Art History', percentComplete: 25, nextTask: 'Renaissance Essay' },
];

export type AnnouncementCategory = 'Campus Event' | 'Academic Affairs' | 'Alert' | 'Student Life';

export interface Announcement {
  category: AnnouncementCategory;
  postedAgo: string;
  title: string;
}

export const announcements: Announcement[] = [
  { category: 'Campus Event', postedAgo: '2d ago', title: 'Career Fair: Spring 2024' },
  { category: 'Academic Affairs', postedAgo: '3d ago', title: 'Final Exam Schedule Posted' },
  { category: 'Alert', postedAgo: 'Yesterday', title: 'Library Maintenance' },
  { category: 'Student Life', postedAgo: '4d ago', title: 'Intramural Sports Signup' },
];
