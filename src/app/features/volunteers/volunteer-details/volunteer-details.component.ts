import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  selector: 'app-volunteer-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Back Button -->
        <button 
          (click)="goBack()" 
          class="mb-6 flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Volunteers
        </button>

        <div *ngIf="volunteer; else loading" class="bg-white rounded-xl shadow-md overflow-hidden">
          <!-- Volunteer Image -->
          <div class="relative h-64 bg-gray-100">
            <img 
              [src]="volunteer.image" 
              [alt]="volunteer.name + ' profile picture'"
              title="Volunteer profile"
              class="w-full h-full object-cover"
              onerror="this.src='assets/images/default-profile.jpg'"
            >
          </div>

          <!-- Volunteer Info -->
          <div class="p-8">
            <h1 class="text-3xl font-medium text-gray-900 mb-4">{{ volunteer.name }}</h1>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h2 class="text-lg font-medium text-gray-900 mb-3">Personal Details</h2>
                <div class="space-y-3">
                  <div>
                    <h3 class="text-sm text-gray-500">Department</h3>
                    <p class="text-base text-gray-900">{{ volunteer.department }}</p>
                  </div>
                  <div>
                    <h3 class="text-sm text-gray-500">Club</h3>
                    <p class="text-base text-gray-900">{{ volunteer.club }}</p>
                  </div>
                  <div>
                    <h3 class="text-sm text-gray-500">Event Assignment</h3>
                    <p class="text-base text-gray-900">{{ volunteer.eventAssigned }}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 class="text-lg font-medium text-gray-900 mb-3">Contact Information</h2>
                <div class="space-y-3">
                  <div>
                    <h3 class="text-sm text-gray-500">Phone Number</h3>
                    <p class="text-base text-gray-900">{{ volunteer.contact }}</p>
                  </div>
                  <div>
                    <h3 class="text-sm text-gray-500">Email Address</h3>
                    <p class="text-base text-gray-900">{{ volunteer.email }}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Actions -->
            <div class="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
              <button 
                (click)="editVolunteer()" 
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Edit Volunteer
              </button>
              
              <button 
                (click)="deleteVolunteer()" 
                class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Delete Volunteer
              </button>
            </div>
          </div>
        </div>
        
        <!-- Loading State -->
        <ng-template #loading>
          <div class="bg-white rounded-xl shadow-md p-8 text-center">
            <div class="flex justify-center mb-4">
              <div class="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            </div>
            <p class="text-gray-500">Loading volunteer details...</p>
          </div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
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
export class VolunteerDetailsComponent implements OnInit {
  volunteer: Volunteer | null = null;
  volunteerId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.volunteerId = this.route.snapshot.paramMap.get('id');
    this.loadVolunteerDetails();
  }

  private loadVolunteerDetails(): void {
    // In a real app, this would be an API call
    // For demo purposes, we're using mock data
    if (this.volunteerId === '1') {
      this.volunteer = {
        id: '1',
        name: 'John Doe',
        department: 'Computer Science',
        club: 'Programming Club',
        eventAssigned: 'Hackathon',
        contact: '1234567890',
        email: 'john.doe@example.com',
        image: 'assets/images/profile-1.jpg'
      };
    } else if (this.volunteerId === '2') {
      this.volunteer = {
        id: '2',
        name: 'Jane Smith',
        department: 'Electronics',
        club: 'Robotics Club',
        eventAssigned: 'Tech Fest',
        contact: '9876543210',
        email: 'jane.smith@example.com',
        image: 'assets/images/profile-2.jpg'
      };
    } else {
      // Handle not found case
      setTimeout(() => {
        this.router.navigate(['/volunteers']);
      }, 2000);
    }
  }

  goBack(): void {
    this.router.navigate(['/volunteers']);
  }

  editVolunteer(): void {
    this.router.navigate(['/volunteers/edit', this.volunteerId]);
  }

  deleteVolunteer(): void {
    if (confirm('Are you sure you want to delete this volunteer?')) {
      // In a real app, this would be an API call
      // For demo purposes, we're just navigating back
      this.router.navigate(['/volunteers']);
    }
  }
} 