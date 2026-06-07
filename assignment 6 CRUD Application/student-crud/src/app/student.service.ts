import { Injectable } from '@angular/core';
import { Student } from './student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', course: 'Computer Science' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', course: 'Mathematics' },
    { id: 3, name: 'Carol White', email: 'carol@example.com', course: 'Physics' }
  ];
  private nextId = 4;

  getAll(): Student[] {
    return this.students;
  }

  getById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }

  add(student: Omit<Student, 'id'>): void {
    this.students.push({ id: this.nextId++, ...student });
  }

  update(updated: Student): void {
    const index = this.students.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.students[index] = updated;
    }
  }

  delete(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
