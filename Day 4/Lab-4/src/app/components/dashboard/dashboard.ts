import { Component } from '@angular/core';
import { StudentCard } from '../student-card/student-card';
import { StudentDetails } from '../student-details/student-details';
import { Student } from '../../models/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StudentCard, StudentDetails],
  template: `
    <h1 style="margin-bottom: 20px;">Student Dashboard</h1>

    <div style="display: flex; gap: 20px; flex-wrap: wrap;">
      @for (s of students; track s.id) {
        <app-student-card [student]="s" (viewDetails)="onStudentSelected($event)">
        </app-student-card>
      }
    </div>

    <app-student-details [student]="selectedStudent"></app-student-details>
  `,
})
export class Dashboard {
  students: Student[] = [
    { id: 1, name: 'Sara', track: 'Frontend', grade: 85 },
    { id: 2, name: 'Ali', track: 'Backend', grade: 70 },
    { id: 3, name: 'Mona', track: 'UI/UX', grade: 90 },
  ];

  selectedStudent?: Student;

  onStudentSelected(student: Student) {
    this.selectedStudent = student;
  }
}
