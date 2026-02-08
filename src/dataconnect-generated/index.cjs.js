const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'collage-erp',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const addNewStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddNewStudent', inputVars);
}
addNewStudentRef.operationName = 'AddNewStudent';
exports.addNewStudentRef = addNewStudentRef;

exports.addNewStudent = function addNewStudent(dcOrVars, vars) {
  return executeMutation(addNewStudentRef(dcOrVars, vars));
};

const getStudentByIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentById', inputVars);
}
getStudentByIdRef.operationName = 'GetStudentById';
exports.getStudentByIdRef = getStudentByIdRef;

exports.getStudentById = function getStudentById(dcOrVars, vars) {
  return executeQuery(getStudentByIdRef(dcOrVars, vars));
};

const updateCourseCreditsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateCourseCredits', inputVars);
}
updateCourseCreditsRef.operationName = 'UpdateCourseCredits';
exports.updateCourseCreditsRef = updateCourseCreditsRef;

exports.updateCourseCredits = function updateCourseCredits(dcOrVars, vars) {
  return executeMutation(updateCourseCreditsRef(dcOrVars, vars));
};

const listCoursesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCourses');
}
listCoursesRef.operationName = 'ListCourses';
exports.listCoursesRef = listCoursesRef;

exports.listCourses = function listCourses(dc) {
  return executeQuery(listCoursesRef(dc));
};
