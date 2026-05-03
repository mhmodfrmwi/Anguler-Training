import { Component, Input } from '@angular/core';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  template: `
    @if (student) {
      <div
        style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-top: 30px; border-left: 5px solid #007bff;"
      >
        <h2>Selected Student Details</h2>
        <p><strong>ID:</strong> {{ student.id }}</p>
        <p><strong>Name:</strong> {{ student.name }}</p>
        <p><strong>Track:</strong> {{ student.track }}</p>
        <p><strong>Grade:</strong> {{ student.grade }} / 100</p>
      </div>
    }
  `,
})
export class StudentDetails {
  @Input() student?: Student;
}
