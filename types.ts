
export enum UserRole {
  STUDENT = 'student',
  FACULTY = 'faculty',
  ADMIN = 'admin'
}

export interface User {
  userId: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface StudentDetails {
  universityRollNo: string;
  admissionNo: string;
  course: string;
  branch: string;
  year: number;
  semester: number;
  section: string;
  batch: string;
  dateOfBirth: string;
  phone: string;
  address: string;
  fatherName: string;
  motherName: string;
  // New Fields
  hostelRoom?: string;
  busRoute?: string;
  samajKalyanId?: string;
  bloodGroup: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  issueDate: string;
  dueDate: string;
  status: 'Issued' | 'Returned' | 'Overdue';
}

export interface PlacementRecord {
  company: string;
  role: string;
  package: string;
  status: 'Applied' | 'Selected' | 'Rejected' | 'In-Progress';
  date: string;
}

export interface AcademicCalendarEvent {
  title: string;
  date: string;
  type: 'Holiday' | 'Exam' | 'Event';
}

export interface Topic {
  id: string;
  subject: string;
  title: string;
  type: 'Theory' | 'Lab';
  status: 'Completed' | 'Pending';
}

export interface FacultyMember {
  name: string;
  designation: string;
  department: string;
  email: string;
  specialization: string;
  type: 'Associated' | 'Other';
}

export interface AttendanceRecord {
  subject: string;
  totalClasses: number;
  attendedClasses: number;
  percentage: number;
}

export interface SubjectResult {
  name: string;
  marks: number;
  grade: string;
}

export interface SemesterResult {
  semester: number;
  subjects: SubjectResult[];
  sgpa: number;
  cgpa: number;
}

export interface FeeStatus {
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface Notice {
  noticeId: string;
  title: string;
  description: string;
  date: string;
  createdBy: string;
  category: 'Academic' | 'Administrative' | 'Event' | 'Holiday';
}
