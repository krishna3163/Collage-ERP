import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddNewStudentData {
  student_insert: Student_Key;
}

export interface AddNewStudentVariables {
  firstName: string;
  lastName: string;
  studentId: string;
  program: string;
  email: string;
  enrollmentDate: TimestampString;
}

export interface Attendance_Key {
  studentId: UUIDString;
  courseId: UUIDString;
  attendanceDate: DateString;
  __typename?: 'Attendance_Key';
}

export interface Course_Key {
  id: UUIDString;
  __typename?: 'Course_Key';
}

export interface Enrollment_Key {
  studentId: UUIDString;
  courseId: UUIDString;
  __typename?: 'Enrollment_Key';
}

export interface GetStudentByIdData {
  student?: {
    id: UUIDString;
    firstName: string;
    lastName: string;
    studentId: string;
    program: string;
    email?: string | null;
    enrollmentDate: TimestampString;
  } & Student_Key;
}

export interface GetStudentByIdVariables {
  id: UUIDString;
}

export interface ListCoursesData {
  courses: ({
    id: UUIDString;
    courseCode: string;
    courseName: string;
    credits: number;
    description?: string | null;
  } & Course_Key)[];
}

export interface Student_Key {
  id: UUIDString;
  __typename?: 'Student_Key';
}

export interface UpdateCourseCreditsData {
  course_update?: Course_Key | null;
}

export interface UpdateCourseCreditsVariables {
  id: UUIDString;
  credits: number;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface AddNewStudentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddNewStudentVariables): MutationRef<AddNewStudentData, AddNewStudentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddNewStudentVariables): MutationRef<AddNewStudentData, AddNewStudentVariables>;
  operationName: string;
}
export const addNewStudentRef: AddNewStudentRef;

export function addNewStudent(vars: AddNewStudentVariables): MutationPromise<AddNewStudentData, AddNewStudentVariables>;
export function addNewStudent(dc: DataConnect, vars: AddNewStudentVariables): MutationPromise<AddNewStudentData, AddNewStudentVariables>;

interface GetStudentByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentByIdVariables): QueryRef<GetStudentByIdData, GetStudentByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetStudentByIdVariables): QueryRef<GetStudentByIdData, GetStudentByIdVariables>;
  operationName: string;
}
export const getStudentByIdRef: GetStudentByIdRef;

export function getStudentById(vars: GetStudentByIdVariables): QueryPromise<GetStudentByIdData, GetStudentByIdVariables>;
export function getStudentById(dc: DataConnect, vars: GetStudentByIdVariables): QueryPromise<GetStudentByIdData, GetStudentByIdVariables>;

interface UpdateCourseCreditsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCourseCreditsVariables): MutationRef<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCourseCreditsVariables): MutationRef<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
  operationName: string;
}
export const updateCourseCreditsRef: UpdateCourseCreditsRef;

export function updateCourseCredits(vars: UpdateCourseCreditsVariables): MutationPromise<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
export function updateCourseCredits(dc: DataConnect, vars: UpdateCourseCreditsVariables): MutationPromise<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;

interface ListCoursesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCoursesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCoursesData, undefined>;
  operationName: string;
}
export const listCoursesRef: ListCoursesRef;

export function listCourses(): QueryPromise<ListCoursesData, undefined>;
export function listCourses(dc: DataConnect): QueryPromise<ListCoursesData, undefined>;

