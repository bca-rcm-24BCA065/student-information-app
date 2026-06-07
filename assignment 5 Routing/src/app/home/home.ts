import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h1>Welcome to Online Learning Portal</h1>
    <p>This is your one-stop platform for online learning.</p>
    <p>Browse our courses, learn about us, or get in touch using the navigation menu above.</p>
  `,
  styles: [`
    h1 { margin-bottom: 10px; }
    p { margin-bottom: 8px; }
  `]
})
export class HomeComponent {}
