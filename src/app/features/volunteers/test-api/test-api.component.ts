import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { VolunteerService, Volunteer } from '../../../core/services/volunteer.service';

@Component({
  selector: 'app-test-api',
  template: `
    <div class="container">
      <h1>API Test</h1>
      <div class="card">
        <div class="card-body">
          <h2>Test POST Request</h2>
          <button (click)="testPostRequest()" class="btn btn-primary">Send Test POST</button>
          <div *ngIf="response" class="mt-3">
            <h3>Response:</h3>
            <pre>{{ response | json }}</pre>
          </div>
          <div *ngIf="error" class="mt-3 text-danger">
            <h3>Error:</h3>
            <pre>{{ error }}</pre>
          </div>
        </div>
      </div>
    </div>
  `,
  standalone: true,
  imports: [CommonModule]
})
export class TestApiComponent implements OnInit {
  response: any;
  error: string | null = null;

  constructor(
    private http: HttpClient,
    private volunteerService: VolunteerService
  ) {}

  ngOnInit(): void {
    console.log('Test API Component initialized');
  }

  testPostRequest(): void {
    console.log('Testing POST request');
    
    const testData: Volunteer = {
      vol_name: 'Test User',
      vol_dept: 'Computer Science',
      vol_role: 'Hackathon Coordinator',
      vol_phone: '1234567890'
    };
    
    console.log('Sending test data:', testData);
    
    // First try with direct HttpClient
    this.http.post('http://localhost:8088/volunteers', testData)
      .subscribe({
        next: (response) => {
          console.log('Direct HTTP POST successful:', response);
          this.response = response;
          this.error = null;
        },
        error: (err) => {
          console.error('Direct HTTP POST error:', err);
          this.error = `Direct HTTP error: ${err.message || JSON.stringify(err)}`;
          
          // If direct HTTP fails, try with the service
          console.log('Trying with volunteer service...');
          this.volunteerService.createVolunteer(testData).subscribe({
            next: (response) => {
              console.log('Service POST successful:', response);
              this.response = response;
              this.error = null;
            },
            error: (serviceErr) => {
              console.error('Service POST error:', serviceErr);
              this.error = `Service error: ${serviceErr.message || JSON.stringify(serviceErr)}`;
            }
          });
        }
      });
  }
}
