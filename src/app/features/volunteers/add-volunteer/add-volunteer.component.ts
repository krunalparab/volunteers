import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { VolunteerService, Volunteer } from '../../../core/services/volunteer.service';

@Component({
  selector: 'app-add-volunteer',
  templateUrl: './add-volunteer.component.html',
  styleUrls: ['./add-volunteer.component.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]
})
export class AddVolunteerComponent {
  volunteerForm: FormGroup;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Chemical'];
  roles = ['Hackathon Coordinator', 'Tech Fest Lead', 'Cultural Coordinator', 'Sports Manager'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private volunteerService: VolunteerService
  ) {
    this.volunteerForm = this.fb.group({
      vol_name: ['', [Validators.required, Validators.minLength(3)]],
      vol_dept: ['', Validators.required],
      vol_role: ['', Validators.required],
      vol_phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]]
    });
  }

  onSubmit(): void {
    console.log('Form validity:', this.volunteerForm.valid);
    console.log('Form values:', this.volunteerForm.value);
    console.log('Form errors:', this.getFormValidationErrors());
    
    Object.keys(this.volunteerForm.controls).forEach(key => {
      const control = this.volunteerForm.get(key);
      control?.markAsTouched();
      control?.updateValueAndValidity();
    });
    
    console.log('Form validity after update:', this.volunteerForm.valid);
    
    this.isSubmitting = true;
    this.errorMessage = null;
    this.successMessage = null;

    const volunteerData: Volunteer = {
      vol_name: this.volunteerForm.get('vol_name')?.value,
      vol_dept: this.volunteerForm.get('vol_dept')?.value,
      vol_role: this.volunteerForm.get('vol_role')?.value,
      vol_phone: this.volunteerForm.get('vol_phone')?.value
    };

    console.log('Sending to API:', volunteerData);

    if (!volunteerData.vol_name || !volunteerData.vol_dept || 
        !volunteerData.vol_role || !volunteerData.vol_phone) {
      this.isSubmitting = false;
      this.errorMessage = 'Please fill in all required fields correctly';
      setTimeout(() => this.errorMessage = null, 3000);
      return;
    }

    console.log('About to call createVolunteer service method');
    this.volunteerService.createVolunteer(volunteerData).subscribe({
      next: (response) => {
        console.log('API Response Success:', response);
        this.isSubmitting = false;
        this.successMessage = 'Volunteer added successfully!';
        this.volunteerForm.reset();
        
        setTimeout(() => {
          this.successMessage = null;
          this.router.navigate(['/view-volunteers']);
        }, 2000);
      },
      error: (error) => {
        console.error('API Response Error:', error);
        this.isSubmitting = false;
        this.errorMessage = error.message || 'Failed to add volunteer. Please try again.';
        setTimeout(() => this.errorMessage = null, 5000);
      }
    });
  }

  getFormValidationErrors(): string[] {
    const errors: string[] = [];
    Object.keys(this.volunteerForm.controls).forEach(key => {
      const control = this.volunteerForm.get(key);
      if (control?.errors) {
        Object.keys(control.errors).forEach(errorKey => {
          errors.push(`${key} - ${errorKey}`);
        });
      }
    });
    return errors;
  }
}
