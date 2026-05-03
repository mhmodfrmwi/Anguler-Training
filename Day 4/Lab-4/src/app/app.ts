import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],
  template: `
    <app-navbar></app-navbar>
    <div style="padding: 30px;">
      <router-outlet></router-outlet>
    </div>
  `,
})
export class App {
  title = 'student-dashboard';
}
