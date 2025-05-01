import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LandingComponent } from '../landing/landing.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, LandingComponent],
  template: `
    <app-landing></app-landing>
    
    <main class="home-content">
      <!-- Stats Section -->
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon volunteers-icon"></div>
              <div class="stat-value">500+</div>
              <div class="stat-label">Active Volunteers</div>
            </div>
            <div class="stat-card">
              <div class="stat-icon events-icon"></div>
              <div class="stat-value">50+</div>
              <div class="stat-label">Events Managed</div>
            </div>
            <div class="stat-card">
              <div class="stat-icon hours-icon"></div>
              <div class="stat-value">10,000+</div>
              <div class="stat-label">Volunteer Hours</div>
            </div>
            <div class="stat-card">
              <div class="stat-icon organizations-icon"></div>
              <div class="stat-value">25+</div>
              <div class="stat-label">Partner Organizations</div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- How It Works Section -->
      <section class="how-it-works">
        <div class="container">
          <h2 class="section-title">How It Works</h2>
          <div class="steps-container">
            <div class="step">
              <div class="step-number">1</div>
              <h3 class="step-title">Register</h3>
              <p class="step-description">Create an account and complete your volunteer profile with skills and availability.</p>
            </div>
            <div class="step">
              <div class="step-number">2</div>
              <h3 class="step-title">Find Opportunities</h3>
              <p class="step-description">Browse volunteer opportunities that match your interests and schedule.</p>
            </div>
            <div class="step">
              <div class="step-number">3</div>
              <h3 class="step-title">Track Hours</h3>
              <p class="step-description">Log your volunteer hours and get digital verification from event coordinators.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .home-content {
      display: flex;
      flex-direction: column;
    }
    
    .stats-section {
      background-color: white;
      padding: 3rem 0;
    }
    
    .stats-grid {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 2rem;
    }
    
    .stat-card {
      flex: 1;
      min-width: 200px;
      background: white;
      border-radius: 8px;
      padding: 1.5rem;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease;
    }
    
    .stat-card:hover {
      transform: translateY(-5px);
    }
    
    .stat-icon {
      width: 50px;
      height: 50px;
      margin: 0 auto 1rem;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }
    
    .volunteers-icon {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300c2ff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'%3E%3C/path%3E%3C/svg%3E");
    }
    
    .events-icon {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300c2ff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'%3E%3C/path%3E%3C/svg%3E");
    }
    
    .hours-icon {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300c2ff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'%3E%3C/path%3E%3C/svg%3E");
    }
    
    .organizations-icon {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2300c2ff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'%3E%3C/path%3E%3C/svg%3E");
    }
    
    .stat-value {
      font-size: 2.5rem;
      font-weight: 700;
      color: #00c2ff;
      margin-bottom: 0.5rem;
    }
    
    .stat-label {
      font-size: 1rem;
      color: #4b5563;
    }
    
    .how-it-works {
      background-color: #f0f9ff;
      padding: 4rem 0;
    }
    
    .section-title {
      font-size: 2rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 3rem;
      color: #1f2937;
    }
    
    .steps-container {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 2rem;
      max-width: 1000px;
      margin: 0 auto;
    }
    
    .step {
      flex: 1;
      min-width: 250px;
      text-align: center;
      padding: 1.5rem;
    }
    
    .step-number {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: #00c2ff;
      color: white;
      font-size: 1.5rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;
    }
    
    .step-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #1f2937;
    }
    
    .step-description {
      color: #4b5563;
      line-height: 1.6;
    }
    
    @media (max-width: 768px) {
      .stats-grid, .steps-container {
        flex-direction: column;
        gap: 1.5rem;
      }
      
      .step, .stat-card {
        min-width: 100%;
      }
    }
  `]
})
export class HomeComponent {} 