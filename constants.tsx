
import { UserRole, Notice, AttendanceRecord, SemesterResult, FeeStatus, LibraryBook, PlacementRecord, AcademicCalendarEvent, Topic, FacultyMember } from './types';

export const MOCK_NOTICES: Notice[] = [
  {
    noticeId: '1',
    title: 'End Term Examination Schedule',
    description: 'The end-term examination for the current semester will commence from May 15th, 2024.',
    date: '2024-04-10',
    createdBy: 'Admin Office',
    category: 'Academic'
  }
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { subject: 'Cloud Computing', totalClasses: 45, attendedClasses: 40, percentage: 88.8 },
  { subject: 'Machine Learning', totalClasses: 50, attendedClasses: 42, percentage: 84.0 },
  { subject: 'Web Security', totalClasses: 30, attendedClasses: 28, percentage: 93.3 }
];

export const MOCK_LIBRARY: LibraryBook[] = [
  { id: 'BK101', title: 'Clean Code', author: 'Robert C. Martin', issueDate: '2024-03-10', dueDate: '2024-03-24', status: 'Returned' },
  { id: 'BK102', title: 'Operating Systems', author: 'Galvin', issueDate: '2024-04-01', dueDate: '2024-04-15', status: 'Issued' },
];

export const MOCK_PLACEMENTS: PlacementRecord[] = [
  { company: 'Google', role: 'SWE Intern', package: '$120k', status: 'In-Progress', date: '2024-05-10' },
  { company: 'Microsoft', role: 'Product Manager', package: '$110k', status: 'Selected', date: '2024-04-22' },
];

export const MOCK_CALENDAR: AcademicCalendarEvent[] = [
  { title: 'Spring Break', date: '2024-03-20', type: 'Holiday' },
  { title: 'Mid-Term Exams', date: '2024-04-15', type: 'Exam' },
  { title: 'Annual Cultural Fest', date: '2024-05-01', type: 'Event' },
];

export const MOCK_TOPICS: Topic[] = [
  { id: 'T1', subject: 'Cloud Computing', title: 'Virtualization & Hypervisors', type: 'Theory', status: 'Completed' },
  { id: 'T2', subject: 'Cloud Computing', title: 'AWS EC2 Deployment', type: 'Lab', status: 'Completed' },
  { id: 'T3', subject: 'Machine Learning', title: 'Backpropagation Algorithm', type: 'Theory', status: 'Pending' },
];

export const MOCK_FACULTY: FacultyMember[] = [
  { name: 'Dr. Emily Watson', designation: 'Head of Department', department: 'Computer Science', email: 'emily.w@edu.com', specialization: 'AI/ML', type: 'Associated' },
  { name: 'Prof. Alan Turing', designation: 'Senior Lecturer', department: 'Mathematics', email: 'alan.t@edu.com', specialization: 'Algorithms', type: 'Associated' },
  { name: 'Mr. John Smith', designation: 'Registrar', department: 'Administration', email: 'registrar@edu.com', specialization: 'Management', type: 'Other' },
];

export const MOCK_RESULTS: SemesterResult[] = [
  {
    semester: 5,
    sgpa: 8.5,
    cgpa: 8.2,
    subjects: [
      { name: 'Database Systems', marks: 88, grade: 'A' },
      { name: 'OS', marks: 82, grade: 'B+' }
    ]
  }
];

export const MOCK_FEES: FeeStatus = {
  totalAmount: 125000,
  paidAmount: 110000,
  dueAmount: 15000,
  status: 'Pending'
};
