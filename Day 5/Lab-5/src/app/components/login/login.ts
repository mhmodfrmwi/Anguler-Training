import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email, form, required, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, FormField],
  templateUrl: './login.html',
})
export class Login {
  loginModel = signal({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Input Must Be Valid Email' });
    required(schemaPath.password, { message: 'Password is required' });
  });

  onSubmit() {
    if (this.loginForm().invalid()) {
      return;
    }
    console.log('Login Data Submitted:', this.loginModel());
  }
}
