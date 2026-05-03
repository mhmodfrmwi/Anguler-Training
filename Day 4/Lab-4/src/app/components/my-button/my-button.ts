import { Component } from '@angular/core';

@Component({
  selector: 'app-my-button',
  standalone: true,
  template: `
    <button class="custom-btn">
      <ng-content></ng-content>
    </button>
  `,
  styles: [
    `
      .custom-btn {
        padding: 8px 16px;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: bold;
      }
      .custom-btn:hover {
        background-color: #0056b3;
      }
    `,
  ],
})
export class MyButton {}
