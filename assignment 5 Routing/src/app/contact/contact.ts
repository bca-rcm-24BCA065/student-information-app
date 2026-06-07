import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <h1>Contact Us</h1>
    <p>Get in touch with us using the details below:</p>
    <ul>
      <li><strong>Email:</strong> support&#64;learningportal.com</li>
      <li><strong>Phone:</strong> +1 234 567 8900</li>
      <li><strong>Address:</strong> 123 Learning Street, Education City</li>
    </ul>
  `,
  styles: [`
    h1 { margin-bottom: 10px; }
    p { margin-bottom: 8px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 5px; }
  `]
})
export class ContactComponent {}
