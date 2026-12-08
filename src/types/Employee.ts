export interface Employee {
  id: number;
  name: string;
  email: string;
  department_name: string;
  joiningDate: string;
  dateOfBirth?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
}
