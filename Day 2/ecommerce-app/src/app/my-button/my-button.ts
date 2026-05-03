import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-my-button',
  imports: [],
  template: `
    <button class="btn btn-primary w-100 mt-2" (click)="onClick.emit()">
      <ng-content></ng-content>
    </button>
  `,
})
export class MyButtonComponent {
  @Output() onClick = new EventEmitter<void>();
}
