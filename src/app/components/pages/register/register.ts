import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './register.html',
})
export class Register {
  registerForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    // Create form with validation
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    });
  }

  // Getters for easier template access
  get username() {
    return this.registerForm.get('username');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }

  register() {
    if (this.registerForm.invalid) {
      this.errorMessage = 'Please fill all required fields correctly.';
      this.successMessage = '';
      return;
    }

    const { username, password, confirmPassword } = this.registerForm.value;

    // Check password match
    if (password !== confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      this.successMessage = '';
      return;
    }

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if username already exists
    const existingUser = users.find((u: any) => u.username === username);
    if (existingUser) {
      this.errorMessage = 'Username already taken.';
      this.successMessage = '';
      return;
    }

    //Save new user
    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));

    // Success message
    this.successMessage = 'Registration successful! Redirecting to login...';
    this.errorMessage = '';

    // Redirect after a short delay
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 1500);
  }
}
