import { Component } from '@angular/core';

@Component({
  selector: 'app-card-wrapper',
  standalone: true,
  template: `
    <div
      class="card-wrapper"
      style="border: 1px solid #ddd; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); width: 250px;"
    >
      <ng-content select="h3"></ng-content>
      <hr />
      <ng-content></ng-content>
    </div>
  `,
})
export class CardWrapper {}
