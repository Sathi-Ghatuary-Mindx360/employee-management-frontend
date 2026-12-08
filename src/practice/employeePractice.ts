import type { Employee } from '../types/Employee';

const employees: Employee[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    department_name: 'IT',
    joiningDate: '15-01-2026',
    status: 'ACTIVE',
  },
  {
    id: 2,
    name: 'Priya Singh',
    email: 'priya@gmail.com',
    department_name: 'HR',
    joiningDate: '10-02-2026',
    status: 'ACTIVE',
  },
  {
    id: 3,
    name: 'Amit Kumar',
    email: 'amit@gmail.com',
    department_name: 'IT',
    joiningDate: '05-03-2026',
    status: 'INACTIVE',
  },
  {
    id: 4,
    name: 'Sneha Roy',
    email: 'sneha@gmail.com',
    department_name: 'Finance',
    joiningDate: '12-04-2026',
    status: 'ON_LEAVE',
  },
];

// 1. MAP - Extract employee names
const employeeNames = employees.map((employee) => employee.name);

console.log('Employee Names:', employeeNames);

// 2. FILTER - Find active employees
const activeEmployees = employees.filter((employee) => employee.status === 'ACTIVE');

console.log('Active Employees:', activeEmployees);

// 3. REDUCE - Count employees department-wise
const departmentCount = employees.reduce(
  (result, employee) => {
    result[employee.department_name] = (result[employee.department_name] ?? 0) + 1;

    return result;
  },
  {} as Record<string, number>,
);

console.log('Department Count:', departmentCount);

// 4. FIND - Find employee by ID
const employee = employees.find((employee) => employee.id === 2);

console.log('Found Employee:', employee);

// Object destructuring
const firstEmployee = employees[0];

const { name, email, department_name } = firstEmployee;

console.log('Name:', name);
console.log('Email:', email);
console.log('Department:', department_name);
// Update employee without modifying original object
const updatedEmployee = {
  ...firstEmployee,
  department_name: 'Finance',
};

console.log('Updated Employee:', updatedEmployee);
console.log('Original Employee:', firstEmployee);
const dateOfBirth = firstEmployee?.dateOfBirth;

console.log('Date of Birth:', dateOfBirth);
const displayDateOfBirth = firstEmployee.dateOfBirth ?? 'Not provided';

console.log(displayDateOfBirth);
