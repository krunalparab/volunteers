import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor() {}

  onSubmit() {
    // Reset messages
    this.errorMessage = '';
    this.successMessage = '';

    // Basic validation
    if (!this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    // Here you would typically call your authentication service
    // For now, we'll just simulate a login attempt
    this.simulateLogin();
  }

  private simulateLogin() {
    // Simulate API call
    setTimeout(() => {
      if (this.email === 'test@example.com' && this.password === 'password') {
        this.successMessage = 'Login successful! Redirecting...';
        // Here you would typically:
        // 1. Store the token
        // 2. Update the auth state
        // 3. Redirect to dashboard
      } else {
        this.errorMessage = 'Invalid email or password';
      }
    }, 1000);
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  loginWithGoogle() {
    // Implement Google OAuth login
    console.log('Google login clicked');
  }

  loginWithGithub() {
    // Implement GitHub OAuth login
    console.log('GitHub login clicked');
  }
} 