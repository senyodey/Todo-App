import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.html',
})
export class Login {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    
    // Create form with required fields
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  // Getters for easy access in HTML
  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  login() {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please enter your username and password.';
      return;
    }

    const { username, password } = this.loginForm.value;

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user exists
    const user = users.find((u: any) => u.username === username);

    if (!user) {
      this.errorMessage = 'User with this credential doesn’t exist.';
      return;
    }

    // Check password match
    if (user.password !== password) {
      this.errorMessage = 'Invalid username or password.';
      return;
    }

    //  Save active user to localStorage
    localStorage.setItem('activeUser', JSON.stringify(user));

    // Redirect to dashboard
    this.router.navigate(['/dashboard']);
    
  }
}
