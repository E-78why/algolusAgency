export interface CourseGrade {
  code: string;
  title: string;
  credits: number;
  grade: string;
  points: number;
}

export interface SemesterRecord {
  label: string;
  courses: CourseGrade[];
  totals: { credits: number; gpa: number; points: number };
}

export const academicSummary = {
  cumulativeGpa: 3.85,
  gpaTrend: '+0.05 from last sem',
  totalCredits: 92,
  creditsRequired: 120,
  standing: 'Good Standing',
  standingNote: "Dean's List Eligible",
  program: 'B.S. Computer Science',
  yearLabel: 'Year 3 · Junior',
  lastUpdated: 'October 24, 2023',
};

export const semesters: SemesterRecord[] = [
  {
    label: 'Fall 2023',
    courses: [
      { code: 'CS 341', title: 'Data Structures & Algorithms', credits: 4.0, grade: 'A', points: 16.0 },
      { code: 'MATH 202', title: 'Calculus II', credits: 3.0, grade: 'B+', points: 9.9 },
      { code: 'CS 305', title: 'Operating Systems', credits: 3.0, grade: 'A', points: 12.0 },
      { code: 'ENG 210', title: 'Technical Writing', credits: 3.0, grade: 'A-', points: 11.1 },
      { code: 'PHYS 102', title: 'University Physics II', credits: 4.0, grade: 'A', points: 12.0 },
    ],
    totals: { credits: 17.0, gpa: 3.59, points: 61.0 },
  },
  {
    label: 'Spring 2023',
    courses: [
      { code: 'CS 220', title: 'Discrete Mathematics', credits: 3.0, grade: 'A', points: 12.0 },
      { code: 'CS 250', title: 'Computer Organization', credits: 4.0, grade: 'B+', points: 13.2 },
      { code: 'MATH 201', title: 'Calculus I', credits: 3.0, grade: 'A-', points: 11.1 },
      { code: 'PHYS 101', title: 'University Physics I', credits: 4.0, grade: 'B', points: 12.0 },
    ],
    totals: { credits: 14.0, gpa: 3.45, points: 48.3 },
  },
  {
    label: 'Fall 2022',
    courses: [
      { code: 'CS 101', title: 'Intro to Programming', credits: 4.0, grade: 'A', points: 16.0 },
      { code: 'MATH 150', title: 'Precalculus', credits: 3.0, grade: 'A-', points: 11.1 },
      { code: 'ENG 101', title: 'College Composition', credits: 3.0, grade: 'A', points: 12.0 },
      { code: 'HIST 110', title: 'World History', credits: 3.0, grade: 'B+', points: 9.9 },
    ],
    totals: { credits: 13.0, gpa: 3.77, points: 49.0 },
  },
];
