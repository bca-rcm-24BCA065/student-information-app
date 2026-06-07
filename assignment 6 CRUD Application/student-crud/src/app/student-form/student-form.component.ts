import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  isEditMode = false;
  studentId: number | null = null;

  student = {
    name: '',
    email: '',
    course: ''
  };

  constructor(
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.studentId = +idParam;
      const found = this.studentService.getById(this.studentId);
      if (found) {
        this.student = { name: found.name, email: found.email, course: found.course };
      }
    }
  }

  onSubmit(): void {
    if (!this.student.name || !this.student.email || !this.student.course) {
      alert('Please fill in all fields.');
      return;
    }

    if (this.isEditMode && this.studentId !== null) {
      this.studentService.update({ id: this.studentId, ...this.student });
    } else {
      this.studentService.add(this.student);
    }

    this.router.navigate(['/']);
  }
}
