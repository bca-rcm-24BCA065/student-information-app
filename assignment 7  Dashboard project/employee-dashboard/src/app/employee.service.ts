import { Injectable } from '@angular/core';
import { Employee } from './employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    { id: 1, name: 'Alice Johnson',  department: 'Engineering',  salary: 75000, isActive: true  },
    { id: 2, name: 'Bob Smith',       department: 'Marketing',    salary: 55000, isActive: true  },
    { id: 3, name: 'Carol White',     department: 'HR',           salary: 50000, isActive: false },
    { id: 4, name: 'David Brown',     department: 'Engineering',  salary: 80000, isActive: true  },
    { id: 5, name: 'Eva Green',       department: 'Finance',      salary: 65000, isActive: true  },
    { id: 6, name: 'Frank Black',     department: 'Marketing',    salary: 52000, isActive: false },
    { id: 7, name: 'Grace Lee',       department: 'HR',           salary: 48000, isActive: true  },
    { id: 8, name: 'Henry Wilson',    department: 'Finance',      salary: 70000, isActive: true  },
    { id: 9, name: 'Irene Davis',     department: 'Engineering',  salary: 78000, isActive: false },
    { id: 10, name: 'Jack Miller',    department: 'Marketing',    salary: 57000, isActive: true  },
  ];

  getEmployees(): Employee[] {
    return this.employees;
  }

  getTotalEmployees(): number {
    return this.employees.length;
  }

  getActiveEmployees(): number {
    return this.employees.filter(e => e.isActive).length;
  }

  getDepartments(): number {
    const depts = new Set(this.employees.map(e => e.department));
    return depts.size;
  }
}
