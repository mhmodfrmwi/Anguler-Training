import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-us.html',
})
export class ContactUs {
  submittedData: any;

  submitForm(form: NgForm) {
    if (form.valid) {
      this.submittedData = {
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
      };
      form.reset();
    }
  }
}
