import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { VolunteerService, Volunteer } from '../../../core/services/volunteer.service';

@Component({
  selector: 'app-view-volunteers',
  templateUrl: './view-volunteers.component.html',
  styleUrls: ['./view-volunteers.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ViewVolunteersComponent implements OnInit {
  volunteers: any[] = [];
  filteredVolunteers: any[] = [];
  searchQuery: string = '';
  isLoggedIn: boolean = false; // This should be connected to your auth service
  isLoading: boolean = true;
  error: string | null = null;

  constructor(
    private router: Router,
    private volunteerService: VolunteerService
  ) {}

  ngOnInit(): void {
    this.loadVolunteers();
    // TODO: Get actual auth state from your auth service
    this.isLoggedIn = true;
  }

  // Changed from private to public so it can be accessed from the template
  public loadVolunteers(): void {
    this.isLoading = true;
    this.error = null;
    
    this.volunteerService.getVolunteers().subscribe({
      next: (data) => {
        // Map backend volunteer model to frontend model
        this.volunteers = data.map(vol => ({
          id: vol.vol_id?.toString(),
          name: vol.vol_name,
          department: vol.vol_dept,
          club: 'N/A', // Backend doesn't have club field
          eventAssigned: vol.vol_role, // Using role as event
          contact: vol.vol_phone,
          email: 'N/A', // Backend doesn't have email field
          image: 'assets/images/profile-placeholder.jpg' // Default image
        }));
        this.filteredVolunteers = [...this.volunteers];
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching volunteers:', err);
        this.error = 'Failed to load volunteers. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  onSearch(): void {
    const query = this.searchQuery.toLowerCase().trim();
    this.filteredVolunteers = this.volunteers.filter(volunteer =>
      volunteer.name.toLowerCase().includes(query)
    );
  }

  viewDetails(id: string): void {
    this.router.navigate(['/volunteers', id]);
  }

  updateVolunteer(id: string): void {
    this.router.navigate(['/volunteers/edit', id]);
  }

  deleteVolunteer(id: string): void {
    if (confirm('Are you sure you want to delete this volunteer?')) {
      // Convert string id to number for the API
      const numericId = parseInt(id, 10);
      
      this.volunteerService.deleteVolunteer(numericId).subscribe({
        next: () => {
          // Remove from local array after successful deletion
          this.volunteers = this.volunteers.filter(v => v.id !== id);
          this.onSearch(); // Refresh filtered list
        },
        error: (err) => {
          console.error('Error deleting volunteer:', err);
          alert('Failed to delete volunteer. Please try again later.');
        }
      });
    }
  }
}