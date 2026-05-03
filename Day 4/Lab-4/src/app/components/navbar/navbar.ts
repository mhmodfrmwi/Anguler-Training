import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav style="background-color: #343a40; padding: 15px; display: flex; gap: 20px;">
      <a
        routerLink="/dashboard"
        routerLinkActive="active-link"
        style="color: white; text-decoration: none; font-size: 1.1rem; padding: 5px 10px;"
        >Dashboard</a
      >
      <a
        routerLink="/clock"
        routerLinkActive="active-link"
        style="color: white; text-decoration: none; font-size: 1.1rem; padding: 5px 10px;"
        >Live Clock</a
      >
    </nav>
  `,
  styles: [
    `
      .active-link {
        font-weight: bold;
        border-bottom: 2px solid #007bff;
      }
    `,
  ],
})
export class Navbar {}
