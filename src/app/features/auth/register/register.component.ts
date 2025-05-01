import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      agreeToTerms: [false, Validators.requiredTrue]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  ngOnInit(): void {}

  private passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password?.value !== confirmPassword?.value) {
      confirmPassword?.setErrors({ mismatch: true });
      return { mismatch: true };
    }
    
    return null;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      // Simulate API call
      setTimeout(() => {
        if (this.registerForm.get('email')?.value === 'test@example.com') {
          this.errorMessage = 'This email is already registered';
        } else {
          this.successMessage = 'Registration successful! Please check your email to verify your account.';
          this.registerForm.reset();
        }
      }, 1000);
    } else {
      this.registerForm.markAllAsTouched();
      this.errorMessage = 'Please fill in all required fields correctly';
    }
  }

  registerWithGoogle(): void {
    console.log('Google registration clicked');
  }

  registerWithGithub(): void {
    console.log('GitHub registration clicked');
  }

  togglePasswordVisibility(field: 'password' | 'confirmPassword'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  getPasswordStrength(): { color: string; text: string } {
    const password = this.registerForm.get('password')?.value;
    if (!password) {
      return { color: 'text-gray-400', text: 'Not Set' };
    }

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const length = password.length;

    const score = [hasLower, hasUpper, hasNumber, hasSpecial]
      .filter(Boolean).length + (length >= 8 ? 1 : 0);

    switch (score) {
      case 5:
        return { color: 'text-green-500', text: 'Strong' };
      case 4:
        return { color: 'text-blue-500', text: 'Good' };
      case 3:
        return { color: 'text-yellow-500', text: 'Fair' };
      default:
        return { color: 'text-red-500', text: 'Weak' };
    }
  }
} 