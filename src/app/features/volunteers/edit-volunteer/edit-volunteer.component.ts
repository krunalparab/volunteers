import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

interface Volunteer {
  id: string;
  name: string;
  department: string;
  club: string;
  eventAssigned: string;
  contact: string;
  email: string;
  image: string;
}

@Component({
  selector: 'app-edit-volunteer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Alert Messages -->
        <div *ngIf="errorMessage" class="mb-6 p-4 rounded-lg bg-red-50 border-l-4 border-red-400" role="alert">
          <p class="text-sm text-red-700">{{ errorMessage }}</p>
        </div>

        <div *ngIf="successMessage" class="mb-6 p-4 rounded-lg bg-green-50 border-l-4 border-green-400" role="alert">
          <p class="text-sm text-green-700">{{ successMessage }}</p>
        </div>

        <!-- Loading State -->
        <div *ngIf="isLoading" class="mb-6 p-6 bg-white rounded-xl shadow-sm text-center">
          <div class="flex justify-center mb-4">
            <div class="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
          <p class="text-gray-500">Loading volunteer data...</p>
        </div>

        <!-- Form Card -->
        <div *ngIf="!isLoading" class="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300">
          <!-- Header -->
          <div class="px-8 pt-8 pb-6">
            <h1 class="text-2xl font-light text-gray-800 mb-2">Edit Volunteer</h1>
            <p class="text-sm text-gray-500">Update volunteer information</p>
          </div>

          <!-- Form Content -->
          <div class="px-8 pb-8">
            <form [formGroup]="volunteerForm" (ngSubmit)="onSubmit()" class="space-y-8">
              <!-- Personal Info Section -->
              <div class="space-y-6">
                <div class="border-b border-gray-100 pb-2">
                  <h2 class="text-lg font-light text-gray-700">Personal Information</h2>
                </div>
                
                <!-- Name Field -->
                <div class="form-field">
                  <label for="name" class="form-label">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    formControlName="name"
                    class="form-input"
                    placeholder="Enter full name"
                  >
                  <div *ngIf="volunteerForm.get('name')?.invalid && volunteerForm.get('name')?.touched" class="form-error">
                    <span *ngIf="volunteerForm.get('name')?.errors?.['required']">Name is required</span>
                    <span *ngIf="volunteerForm.get('name')?.errors?.['minlength']">Name must be at least 3 characters</span>
                  </div>
                </div>

                <!-- Department and Club Row -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="form-field">
                    <label for="department" class="form-label">Department</label>
                    <select id="department" formControlName="department" class="form-select">
                      <option value="" disabled>Select department</option>
                      <option *ngFor="let dept of departments" [value]="dept">{{ dept }}</option>
                    </select>
                    <div *ngIf="volunteerForm.get('department')?.invalid && volunteerForm.get('department')?.touched" class="form-error">
                      Department is required
                    </div>
                  </div>

                  <div class="form-field">
                    <label for="club" class="form-label">Club</label>
                    <select id="club" formControlName="club" class="form-select">
                      <option value="" disabled>Select club</option>
                      <option *ngFor="let club of clubs" [value]="club">{{ club }}</option>
                    </select>
                    <div *ngIf="volunteerForm.get('club')?.invalid && volunteerForm.get('club')?.touched" class="form-error">
                      Club is required
                    </div>
                  </div>
                </div>
              </div>

              <!-- Contact Info Section -->
              <div class="space-y-6">
                <div class="border-b border-gray-100 pb-2">
                  <h2 class="text-lg font-light text-gray-700">Contact Information</h2>
                </div>

                <!-- Contact and Email Row -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="form-field">
                    <label for="contact" class="form-label">Contact Number</label>
                    <input 
                      type="tel" 
                      id="contact" 
                      formControlName="contact"
                      class="form-input"
                      placeholder="10-digit number"
                    >
                    <div *ngIf="volunteerForm.get('contact')?.invalid && volunteerForm.get('contact')?.touched" class="form-error">
                      <span *ngIf="volunteerForm.get('contact')?.errors?.['required']">Contact number is required</span>
                      <span *ngIf="volunteerForm.get('contact')?.errors?.['pattern']">Enter a valid 10-digit number</span>
                    </div>
                  </div>

                  <div class="form-field">
                    <label for="email" class="form-label">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      formControlName="email"
                      class="form-input"
                      placeholder="email@example.com"
                    >
                    <div *ngIf="volunteerForm.get('email')?.invalid && volunteerForm.get('email')?.touched" class="form-error">
                      <span *ngIf="volunteerForm.get('email')?.errors?.['required']">Email is required</span>
                      <span *ngIf="volunteerForm.get('email')?.errors?.['email']">Enter a valid email address</span>
                    </div>
                  </div>
                </div>

                <!-- Event Assignment -->
                <div class="form-field">
                  <label for="eventAssigned" class="form-label">Event Assignment</label>
                  <select id="eventAssigned" formControlName="eventAssigned" class="form-select">
                    <option value="" disabled>Select event</option>
                    <option *ngFor="let event of events" [value]="event">{{ event }}</option>
                  </select>
                  <div *ngIf="volunteerForm.get('eventAssigned')?.invalid && volunteerForm.get('eventAssigned')?.touched" class="form-error">
                    Event assignment is required
                  </div>
                </div>
              </div>

              <!-- Profile Picture Preview -->
              <div class="space-y-6">
                <div class="border-b border-gray-100 pb-2">
                  <h2 class="text-lg font-light text-gray-700">Profile Picture</h2>
                </div>

                <div class="bg-gray-50 rounded-lg p-6">
                  <div class="flex items-center justify-center">
                    <div class="w-32 h-32 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center overflow-hidden">
                      <img 
                        [src]="imagePreview || 'assets/images/default-profile.jpg'" 
                        alt="Profile preview"
                        title="Profile image preview"
                        class="w-full h-full object-cover"
                      >
                    </div>
                  </div>
                  <div class="mt-4 text-center">
                    <p class="text-xs text-gray-500 mb-2">Current profile picture</p>
                    <button 
                      type="button"
                      (click)="openFilePicker()"
                      class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer transition-colors duration-200"
                    >
                      Change Photo
                    </button>
                    <input 
                      type="file" 
                      id="image"
                      #imageInput
                      class="hidden" 
                      (change)="onFileSelected($event)" 
                      accept="image/*"
                    >
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="pt-6 flex flex-wrap gap-4">
                <button 
                  type="submit" 
                  [disabled]="isSubmitting || volunteerForm.invalid" 
                  class="flex-1 py-3 px-4 border border-transparent rounded-md text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
                >
                  <span *ngIf="!isSubmitting">Save Changes</span>
                  <span *ngIf="isSubmitting" class="flex items-center justify-center">
                    <span class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                    Saving...
                  </span>
                </button>
                
                <button 
                  type="button"
                  (click)="goBack()"
                  class="flex-1 py-3 px-4 border border-gray-300 rounded-md text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 shadow-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    /* Form field styles */
    .form-field {
      margin-bottom: 1.5rem;
    }
    
    .form-label {
      display: block;
      font-size: 0.875rem;
      font-weight: 400;
      color: #4B5563;
      margin-bottom: 0.5rem;
      letter-spacing: 0.025em;
    }
    
    .form-input,
    .form-select {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid #E5E7EB;
      border-radius: 0.5rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #1F2937;
      background-color: white;
      transition: all 0.2s ease;
      appearance: none;
    }
    
    .form-select {
      background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
      background-position: right 0.75rem center;
      background-repeat: no-repeat;
      background-size: 1.25em 1.25em;
      padding-right: 2.5rem;
    }
    
    .form-input::placeholder,
    .form-select::placeholder {
      color: #9CA3AF;
    }
    
    .form-input:hover,
    .form-select:hover {
      border-color: #D1D5DB;
    }
    
    .form-input:focus,
    .form-select:focus {
      outline: none;
      border-color: #3B82F6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.08);
    }
    
    .form-error {
      margin-top: 0.375rem;
      font-size: 0.75rem;
      color: #DC2626;
      letter-spacing: 0.025em;
    }
    
    /* Alert animations */
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(-0.5rem);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    [role="alert"] {
      animation: slideIn 0.2s ease-out;
    }
    
    /* Loading spinner */
    .animate-spin {
      animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `]
})
export class EditVolunteerComponent implements OnInit {
  volunteerForm: FormGroup;
  volunteerId: string | null = null;
  imagePreview: string | null = null;
  isLoading = true;
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  departments = ['Computer Science', 'Electronics', 'Mechanical', 'Civil', 'Chemical'];
  clubs = ['Programming Club', 'Robotics Club', 'Cultural Club', 'Sports Club'];
  events = ['Hackathon', 'Tech Fest', 'Cultural Night', 'Sports Meet'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.volunteerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      department: ['', Validators.required],
      club: ['', Validators.required],
      eventAssigned: ['', Validators.required],
      contact: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      image: [null]
    });
  }

  ngOnInit(): void {
    this.volunteerId = this.route.snapshot.paramMap.get('id');
    if (!this.volunteerId) {
      this.router.navigate(['/volunteers']);
      return;
    }
    
    this.loadVolunteerData();
  }

  private loadVolunteerData(): void {
    // Simulate API call delay
    setTimeout(() => {
      // Mock data - in a real app, this would come from an API
      const volunteerData = this.getVolunteerData(this.volunteerId!);
      
      if (volunteerData) {
        this.volunteerForm.patchValue({
          name: volunteerData.name,
          department: volunteerData.department,
          club: volunteerData.club,
          eventAssigned: volunteerData.eventAssigned,
          contact: volunteerData.contact,
          email: volunteerData.email
        });
        
        this.imagePreview = volunteerData.image;
      } else {
        this.errorMessage = 'Volunteer not found';
        setTimeout(() => {
          this.router.navigate(['/volunteers']);
        }, 2000);
      }
      
      this.isLoading = false;
    }, 1000);
  }

  private getVolunteerData(id: string): Volunteer | null {
    // Mock data - replace with actual API call
    const volunteers: Record<string, Volunteer> = {
      '1': {
        id: '1',
        name: 'John Doe',
        department: 'Computer Science',
        club: 'Programming Club',
        eventAssigned: 'Hackathon',
        contact: '1234567890',
        email: 'john.doe@example.com',
        image: 'assets/images/profile-1.jpg'
      },
      '2': {
        id: '2',
        name: 'Jane Smith',
        department: 'Electronics',
        club: 'Robotics Club',
        eventAssigned: 'Tech Fest',
        contact: '9876543210',
        email: 'jane.smith@example.com',
        image: 'assets/images/profile-2.jpg'
      }
    };
    
    return volunteers[id] || null;
  }

  onSubmit(): void {
    if (this.volunteerForm.valid) {
      this.isSubmitting = true;
      this.errorMessage = null;
      this.successMessage = null;

      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.successMessage = 'Volunteer updated successfully!';
        
        setTimeout(() => {
          this.router.navigate(['/volunteers']);
        }, 2000);
      }, 1500);
    } else {
      this.volunteerForm.markAllAsTouched();
      this.errorMessage = 'Please fill in all required fields correctly';
      setTimeout(() => this.errorMessage = null, 3000);
    }
  }

  openFilePicker(): void {
    const fileInput = document.getElementById('image') as HTMLInputElement;
    fileInput?.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      const file = input.files[0];
      if (file.type.match(/image\/*/) && file.size <= 10 * 1024 * 1024) {
        const reader = new FileReader();
        reader.onload = () => {
          this.imagePreview = reader.result as string;
          this.volunteerForm.patchValue({ image: file });
        };
        reader.readAsDataURL(file);
      } else {
        this.errorMessage = file.size > 10 * 1024 * 1024 
          ? 'File size must be less than 10MB' 
          : 'Please upload an image file (PNG, JPG, GIF)';
        setTimeout(() => this.errorMessage = null, 3000);
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/volunteers']);
  }
} 