import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'collage-erp',
  location: 'us-east4'
};

export const addNewStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddNewStudent', inputVars);
}
addNewStudentRef.operationName = 'AddNewStudent';

export function addNewStudent(dcOrVars, vars) {
  return executeMutation(addNewStudentRef(dcOrVars, vars));
}

export const getStudentByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentById', inputVars);
}
getStudentByIdRef.operationName = 'GetStudentById';

export function getStudentById(dcOrVars, vars) {
  return executeQuery(getStudentByIdRef(dcOrVars, vars));
}

export const updateCourseCreditsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateCourseCredits', inputVars);
}
updateCourseCreditsRef.operationName = 'UpdateCourseCredits';

export function updateCourseCredits(dcOrVars, vars) {
  return executeMutation(updateCourseCreditsRef(dcOrVars, vars));
}

export const listCoursesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCourses');
}
listCoursesRef.operationName = 'ListCourses';

export function listCourses(dc) {
  return executeQuery(listCoursesRef(dc));
}

