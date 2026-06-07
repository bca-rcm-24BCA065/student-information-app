import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: true,
  template: `
    <h1>Courses</h1>
    <p>Available courses on this platform:</p>
    <ul>
      <li>Introduction to HTML</li>
      <li>CSS Basics</li>
      <li>JavaScript for Beginners</li>
      <li>Angular Framework</li>
      <li>Node.js and Express</li>
    </ul>
  `,
  styles: [`
    h1 { margin-bottom: 10px; }
    p { margin-bottom: 8px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 5px; }
  `]
})
export class CoursesComponent {}
