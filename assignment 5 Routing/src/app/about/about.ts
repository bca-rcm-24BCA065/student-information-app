import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h1>About Us</h1>
    <p>The Online Learning Portal is designed to provide quality education to everyone.</p>
    <p>Our mission is to make learning accessible, flexible, and effective.</p>
    <p>We offer a wide range of courses taught by experienced instructors.</p>
  `,
  styles: [`
    h1 { margin-bottom: 10px; }
    p { margin-bottom: 8px; }
  `]
})
export class AboutComponent {}
