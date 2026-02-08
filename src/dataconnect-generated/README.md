# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetStudentById*](#getstudentbyid)
  - [*ListCourses*](#listcourses)
- [**Mutations**](#mutations)
  - [*AddNewStudent*](#addnewstudent)
  - [*UpdateCourseCredits*](#updatecoursecredits)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetStudentById
You can execute the `GetStudentById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getStudentById(vars: GetStudentByIdVariables): QueryPromise<GetStudentByIdData, GetStudentByIdVariables>;

interface GetStudentByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetStudentByIdVariables): QueryRef<GetStudentByIdData, GetStudentByIdVariables>;
}
export const getStudentByIdRef: GetStudentByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getStudentById(dc: DataConnect, vars: GetStudentByIdVariables): QueryPromise<GetStudentByIdData, GetStudentByIdVariables>;

interface GetStudentByIdRef {
  ...
  (dc: DataConnect, vars: GetStudentByIdVariables): QueryRef<GetStudentByIdData, GetStudentByIdVariables>;
}
export const getStudentByIdRef: GetStudentByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getStudentByIdRef:
```typescript
const name = getStudentByIdRef.operationName;
console.log(name);
```

### Variables
The `GetStudentById` query requires an argument of type `GetStudentByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetStudentByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetStudentById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetStudentByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetStudentById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getStudentById, GetStudentByIdVariables } from '@dataconnect/generated';

// The `GetStudentById` query requires an argument of type `GetStudentByIdVariables`:
const getStudentByIdVars: GetStudentByIdVariables = {
  id: ..., 
};

// Call the `getStudentById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getStudentById(getStudentByIdVars);
// Variables can be defined inline as well.
const { data } = await getStudentById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getStudentById(dataConnect, getStudentByIdVars);

console.log(data.student);

// Or, you can use the `Promise` API.
getStudentById(getStudentByIdVars).then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

### Using `GetStudentById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getStudentByIdRef, GetStudentByIdVariables } from '@dataconnect/generated';

// The `GetStudentById` query requires an argument of type `GetStudentByIdVariables`:
const getStudentByIdVars: GetStudentByIdVariables = {
  id: ..., 
};

// Call the `getStudentByIdRef()` function to get a reference to the query.
const ref = getStudentByIdRef(getStudentByIdVars);
// Variables can be defined inline as well.
const ref = getStudentByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getStudentByIdRef(dataConnect, getStudentByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.student);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.student);
});
```

## ListCourses
You can execute the `ListCourses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCourses(): QueryPromise<ListCoursesData, undefined>;

interface ListCoursesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCoursesData, undefined>;
}
export const listCoursesRef: ListCoursesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCourses(dc: DataConnect): QueryPromise<ListCoursesData, undefined>;

interface ListCoursesRef {
  ...
  (dc: DataConnect): QueryRef<ListCoursesData, undefined>;
}
export const listCoursesRef: ListCoursesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCoursesRef:
```typescript
const name = listCoursesRef.operationName;
console.log(name);
```

### Variables
The `ListCourses` query has no variables.
### Return Type
Recall that executing the `ListCourses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCoursesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListCoursesData {
  courses: ({
    id: UUIDString;
    courseCode: string;
    courseName: string;
    credits: number;
    description?: string | null;
  } & Course_Key)[];
}
```
### Using `ListCourses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCourses } from '@dataconnect/generated';


// Call the `listCourses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCourses();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCourses(dataConnect);

console.log(data.courses);

// Or, you can use the `Promise` API.
listCourses().then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

### Using `ListCourses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCoursesRef } from '@dataconnect/generated';


// Call the `listCoursesRef()` function to get a reference to the query.
const ref = listCoursesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCoursesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.courses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.courses);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## AddNewStudent
You can execute the `AddNewStudent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addNewStudent(vars: AddNewStudentVariables): MutationPromise<AddNewStudentData, AddNewStudentVariables>;

interface AddNewStudentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddNewStudentVariables): MutationRef<AddNewStudentData, AddNewStudentVariables>;
}
export const addNewStudentRef: AddNewStudentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addNewStudent(dc: DataConnect, vars: AddNewStudentVariables): MutationPromise<AddNewStudentData, AddNewStudentVariables>;

interface AddNewStudentRef {
  ...
  (dc: DataConnect, vars: AddNewStudentVariables): MutationRef<AddNewStudentData, AddNewStudentVariables>;
}
export const addNewStudentRef: AddNewStudentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addNewStudentRef:
```typescript
const name = addNewStudentRef.operationName;
console.log(name);
```

### Variables
The `AddNewStudent` mutation requires an argument of type `AddNewStudentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddNewStudentVariables {
  firstName: string;
  lastName: string;
  studentId: string;
  program: string;
  email: string;
  enrollmentDate: TimestampString;
}
```
### Return Type
Recall that executing the `AddNewStudent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddNewStudentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddNewStudentData {
  student_insert: Student_Key;
}
```
### Using `AddNewStudent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addNewStudent, AddNewStudentVariables } from '@dataconnect/generated';

// The `AddNewStudent` mutation requires an argument of type `AddNewStudentVariables`:
const addNewStudentVars: AddNewStudentVariables = {
  firstName: ..., 
  lastName: ..., 
  studentId: ..., 
  program: ..., 
  email: ..., 
  enrollmentDate: ..., 
};

// Call the `addNewStudent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addNewStudent(addNewStudentVars);
// Variables can be defined inline as well.
const { data } = await addNewStudent({ firstName: ..., lastName: ..., studentId: ..., program: ..., email: ..., enrollmentDate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addNewStudent(dataConnect, addNewStudentVars);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
addNewStudent(addNewStudentVars).then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

### Using `AddNewStudent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addNewStudentRef, AddNewStudentVariables } from '@dataconnect/generated';

// The `AddNewStudent` mutation requires an argument of type `AddNewStudentVariables`:
const addNewStudentVars: AddNewStudentVariables = {
  firstName: ..., 
  lastName: ..., 
  studentId: ..., 
  program: ..., 
  email: ..., 
  enrollmentDate: ..., 
};

// Call the `addNewStudentRef()` function to get a reference to the mutation.
const ref = addNewStudentRef(addNewStudentVars);
// Variables can be defined inline as well.
const ref = addNewStudentRef({ firstName: ..., lastName: ..., studentId: ..., program: ..., email: ..., enrollmentDate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addNewStudentRef(dataConnect, addNewStudentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.student_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.student_insert);
});
```

## UpdateCourseCredits
You can execute the `UpdateCourseCredits` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCourseCredits(vars: UpdateCourseCreditsVariables): MutationPromise<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;

interface UpdateCourseCreditsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCourseCreditsVariables): MutationRef<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
}
export const updateCourseCreditsRef: UpdateCourseCreditsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCourseCredits(dc: DataConnect, vars: UpdateCourseCreditsVariables): MutationPromise<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;

interface UpdateCourseCreditsRef {
  ...
  (dc: DataConnect, vars: UpdateCourseCreditsVariables): MutationRef<UpdateCourseCreditsData, UpdateCourseCreditsVariables>;
}
export const updateCourseCreditsRef: UpdateCourseCreditsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCourseCreditsRef:
```typescript
const name = updateCourseCreditsRef.operationName;
console.log(name);
```

### Variables
The `UpdateCourseCredits` mutation requires an argument of type `UpdateCourseCreditsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCourseCreditsVariables {
  id: UUIDString;
  credits: number;
}
```
### Return Type
Recall that executing the `UpdateCourseCredits` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCourseCreditsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCourseCreditsData {
  course_update?: Course_Key | null;
}
```
### Using `UpdateCourseCredits`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCourseCredits, UpdateCourseCreditsVariables } from '@dataconnect/generated';

// The `UpdateCourseCredits` mutation requires an argument of type `UpdateCourseCreditsVariables`:
const updateCourseCreditsVars: UpdateCourseCreditsVariables = {
  id: ..., 
  credits: ..., 
};

// Call the `updateCourseCredits()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCourseCredits(updateCourseCreditsVars);
// Variables can be defined inline as well.
const { data } = await updateCourseCredits({ id: ..., credits: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCourseCredits(dataConnect, updateCourseCreditsVars);

console.log(data.course_update);

// Or, you can use the `Promise` API.
updateCourseCredits(updateCourseCreditsVars).then((response) => {
  const data = response.data;
  console.log(data.course_update);
});
```

### Using `UpdateCourseCredits`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCourseCreditsRef, UpdateCourseCreditsVariables } from '@dataconnect/generated';

// The `UpdateCourseCredits` mutation requires an argument of type `UpdateCourseCreditsVariables`:
const updateCourseCreditsVars: UpdateCourseCreditsVariables = {
  id: ..., 
  credits: ..., 
};

// Call the `updateCourseCreditsRef()` function to get a reference to the mutation.
const ref = updateCourseCreditsRef(updateCourseCreditsVars);
// Variables can be defined inline as well.
const ref = updateCourseCreditsRef({ id: ..., credits: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCourseCreditsRef(dataConnect, updateCourseCreditsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.course_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.course_update);
});
```

