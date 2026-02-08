import { AddNewStudentData, AddNewStudentVariables, GetStudentByIdData, GetStudentByIdVariables, UpdateCourseCreditsData, UpdateCourseCreditsVariables, ListCoursesData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useAddNewStudent(options?: useDataConnectMutationOptions<AddNewStudentData, FirebaseError, AddNewStudentVariables>): UseDataConnectMutationResult<AddNewStudentData, AddNewStudentVariables>;
export function useAddNewStudent(dc: DataConnect, options?: useDataConnectMutationOptions<AddNewStudentData, FirebaseError, AddNewStudentVariables>): UseDataConnectMutationResult<AddNewStudentData, AddNewStudentVariables>;

export function useGetStudentById(vars: GetStudentByIdVariables, options?: useDataConnectQueryOptions<GetStudentByIdData>): UseDataConnectQueryResult<GetStudentByIdData, GetStudentByIdVariables>;
export function useGetStudentById(dc: DataConnect, vars: GetStudentByIdVariables, options?: useDataConnectQueryOptions<GetStudentByIdData>): UseDataConnectQueryResult<GetStudentByIdData, GetStudentByIdVariables>;

export function useUpdateCourseCredits(options?: useDataConnectMutationOptions<UpdateCourseCreditsData, FirebaseError, UpdateCourseCreditsVariables>): UseDataConnectMutationResult<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
export function useUpdateCourseCredits(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCourseCreditsData, FirebaseError, UpdateCourseCreditsVariables>): UseDataConnectMutationResult<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;

export function useListCourses(options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;
export function useListCourses(dc: DataConnect, options?: useDataConnectQueryOptions<ListCoursesData>): UseDataConnectQueryResult<ListCoursesData, undefined>;
