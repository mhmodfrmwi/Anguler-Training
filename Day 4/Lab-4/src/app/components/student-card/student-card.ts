import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CardWrapper } from '../card-wrapper/card-wrapper';
import { MyButton } from '../my-button/my-button';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CardWrapper, MyButton],
  template: `
    <app-card-wrapper>
      <h3>Student Info</h3>

      <div style="margin-bottom: 15px;">
        <p><strong>Name:</strong> {{ student.name }}</p>
        <p><strong>Track:</strong> {{ student.track }}</p>
        <p><strong>Grade:</strong> {{ student.grade }}</p>
      </div>

      <app-my-button (click)="onViewDetails()">
        <span>View Details</span>
      </app-my-button>
    </app-card-wrapper>
  `,
})
export class StudentCard {
  @Input() student!: Student;
  @Output() viewDetails = new EventEmitter<Student>();

  onViewDetails() {
    this.viewDetails.emit(this.student);
  }
}
