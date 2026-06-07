import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  totalEmployees = 0;
  activeEmployees = 0;
  departments = 0;

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  searchTerm = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.totalEmployees  = this.employeeService.getTotalEmployees();
    this.activeEmployees = this.employeeService.getActiveEmployees();
    this.departments     = this.employeeService.getDepartments();
    this.employees       = this.employeeService.getEmployees();
    this.filteredEmployees = [...this.employees];
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredEmployees = this.employees.filter(e =>
      e.name.toLowerCase().includes(term)
    );
  }
}
