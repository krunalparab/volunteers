import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="landing-page">
      <!-- Background Elements -->
      <div class="background-circle"></div>
      <div class="background-pattern"></div>

      <!-- Main Content -->
      <div class="main-section">
        <div class="container">
          <div class="content-grid">
            <!-- Left Section -->
            <div class="hero-content">
              <h1 class="hero-title">
                <span class="gradient-text">Volunteer Management</span>
                <span class="dark-text">System</span>
              </h1>
              <p class="hero-subtitle">
                Manage, track, and organize volunteers across clubs and events easily.
                Streamline your volunteer coordination process and focus on making an impact.
              </p>
              <div class="cta-buttons">
                <a routerLink="/view-volunteers" class="btn btn-primary">
                  View Volunteers
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </a>
                <a routerLink="/register" class="btn btn-outline">
                  Register Now
                </a>
              </div>
            </div>

            <!-- Right Section -->
            <div class="hero-image">
              <div class="image-container">
                <svg class="volunteer-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .landing-page {
      min-height: 100vh;
      padding-top: 0;
      position: relative;
      overflow: hidden;
      background: var(--light-bg, #f8fafc);
      margin-top: -1px;
    }

    .background-circle {
      position: absolute;
      top: -20%;
      right: -10%;
      width: 60vw;
      height: 60vw;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0,132,255,0.1) 0%, rgba(0,132,255,0) 70%);
      z-index: 0;
    }

    .background-pattern {
      position: absolute;
      bottom: -20%;
      left: -10%;
      width: 50vw;
      height: 50vw;
      background: radial-gradient(circle, rgba(0,132,255,0.05) 0%, rgba(0,132,255,0) 70%);
      z-index: 0;
    }

    .main-section {
      width: 100%;
      background-color: #e7f3ff;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
      margin-top: 0;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
      position: relative;
      z-index: 1;
    }

    .content-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
      min-height: calc(100vh - 80px);
      padding: 4rem 0;
    }

    .hero-content {
      max-width: 600px;
    }

    .hero-title {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }

    .gradient-text {
      display: block;
      background: linear-gradient(135deg, #0084ff 0%, #00c2ff 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-size: 3.5rem;
      margin-bottom: 0.5rem;
    }

    .dark-text {
      display: block;
      color: var(--text-dark, #1f2937);
      font-size: 4.5rem;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      line-height: 1.6;
      color: var(--text-light, #4b5563);
      margin-bottom: 2.5rem;
      max-width: 540px;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.875rem 1.75rem;
      border-radius: 0.5rem;
      font-size: 1rem;
      font-weight: 500;
      letter-spacing: 0.5px;
      transition: all 0.2s ease;
      cursor: pointer;
      text-decoration: none;
    }

    .btn-primary {
      background: #0084ff;
      color: white;
      border: none;
      box-shadow: 0 4px 6px rgba(0, 132, 255, 0.25);
    }

    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 10px rgba(0, 132, 255, 0.35);
      background: #0077e6;
    }

    .btn-outline {
      background: transparent;
      color: #0084ff;
      border: 2px solid #0084ff;
    }

    .btn-outline:hover {
      background: rgba(0, 132, 255, 0.1);
      color: #0077e6;
      border-color: #0077e6;
      transform: translateY(-2px);
    }

    .icon {
      width: 20px;
      height: 20px;
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .image-container {
      width: 100%;
      max-width: 500px;
      aspect-ratio: 1;
      background: var(--white, #ffffff);
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 20px 40px rgba(0, 132, 255, 0.15);
      transform: perspective(1000px) rotateY(-15deg) rotateX(5deg);
      transition: transform 0.3s ease;
    }

    .image-container:hover {
      transform: perspective(1000px) rotateY(-5deg) rotateX(2deg);
    }

    .volunteer-icon {
      width: 100%;
      height: 100%;
      color: #0084ff;
    }

    /* Dark mode styles */
    :host-context(.dark-mode) {
      .landing-page {
        background: var(--dark-blue, #1e293b);
      }

      .main-section {
        background-color: #1a365d;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
      }

      .dark-text {
        color: var(--white, #ffffff);
      }

      .gradient-text {
        background: linear-gradient(135deg, #0084ff 0%, #ffffff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .hero-subtitle {
        color: #a0aec0;
      }

      .image-container {
        background: #2d3748;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      }

      .background-circle,
      .background-pattern {
        opacity: 0.05;
      }
    }

    /* Responsive styles */
    @media (max-width: 1024px) {
      .hero-title {
        font-size: 3.5rem;
      }

      .gradient-text {
        font-size: 3rem;
      }

      .dark-text {
        font-size: 4rem;
      }
    }

    @media (max-width: 768px) {
      .content-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .hero-image {
        order: -1;
      }

      .hero-content {
        text-align: center;
        margin: 0 auto;
      }

      .cta-buttons {
        justify-content: center;
      }

      .hero-title {
        font-size: 3rem;
      }

      .gradient-text {
        font-size: 2.5rem;
      }

      .dark-text {
        font-size: 3.5rem;
      }
    }

    @media (max-width: 640px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .gradient-text {
        font-size: 2.25rem;
      }

      .dark-text {
        font-size: 2.75rem;
      }

      .hero-subtitle {
        font-size: 1.125rem;
      }

      .cta-buttons {
        flex-direction: column;
        width: 100%;
        max-width: 300px;
        margin: 0 auto;
      }

      .btn {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class LandingComponent {} 