import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <div class="container header-container">
        <div class="logo-section">
          <a routerLink="/" class="logo">
            <div class="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <span class="brand-text">Volunteer<span class="highlight">Managrr</span></span>
          </a>
        </div>

        <nav class="nav-links">
          <a routerLink="/" 
             routerLinkActive="active" 
             [routerLinkActiveOptions]="{exact: true}" 
             class="nav-item">HOME</a>
          <a routerLink="/add-volunteer" 
             routerLinkActive="active" 
             class="nav-item">ADD VOLUNTEER</a>
          <a routerLink="/view-volunteers" 
             routerLinkActive="active" 
             class="nav-item">VIEW VOLUNTEERS</a>
          <a routerLink="/login" 
             routerLinkActive="active" 
             class="nav-item">LOGIN</a>
          <a routerLink="/register" 
             routerLinkActive="active" 
             class="nav-item">REGISTER</a>
        </nav>

        <div class="action-buttons">
          <button class="btn btn-icon" (click)="toggleDarkMode()">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path>
            </svg>
            <span>DARK MODE</span>
          </button>
          <button class="btn btn-menu" (click)="toggleMenu()" aria-label="Toggle menu">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12h18M3 6h18M3 18h18"></path>
            </svg>
          </button>
        </div>
      </div>
      
      <!-- Mobile Navigation -->
      <div class="mobile-nav" [class.open]="isMenuOpen">
        <a routerLink="/" 
           routerLinkActive="active" 
           [routerLinkActiveOptions]="{exact: true}" 
           class="mobile-nav-item">HOME</a>
        <a routerLink="/add-volunteer" 
           routerLinkActive="active" 
           class="mobile-nav-item">ADD VOLUNTEER</a>
        <a routerLink="/view-volunteers" 
           routerLinkActive="active" 
           class="mobile-nav-item">VIEW VOLUNTEERS</a>
        <a routerLink="/login" 
           routerLinkActive="active" 
           class="mobile-nav-item">LOGIN</a>
        <a routerLink="/register" 
           routerLinkActive="active" 
           class="mobile-nav-item">REGISTER</a>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-container">
        <div class="hero-content">
          <h1 class="hero-title">Volunteer Management System</h1>
          <p class="hero-description">
            Manage, track, and organize volunteers across clubs and events easily.
          </p>
          <div class="hero-actions">
            <a routerLink="/view-volunteers" class="btn btn-primary">
              View Volunteers
            </a>
            <a routerLink="/register" class="btn btn-outline">
              Register Now
            </a>
          </div>
        </div>
        <div class="hero-image">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="illustration">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      background: var(--white, #ffffff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      z-index: 1000;
      height: 70px;
      display: flex;
      align-items: center;
      flex-direction: column;
    }

    .header-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
      height: 70px;
    }

    .logo-section {
      display: flex;
      align-items: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
    }

    .logo-icon {
      width: 32px;
      height: 32px;
      color: var(--primary-color, #2563eb);
    }

    .brand-text {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-dark, #1f2937);
      letter-spacing: 0.5px;
    }

    .highlight {
      color: var(--primary-color, #2563eb);
    }

    .nav-links {
      display: flex;
      gap: 2.5rem;
      align-items: center;
    }

    .nav-item {
      color: var(--text-dark, #1f2937);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.5px;
      padding: 0.5rem 0;
      transition: color 0.2s ease;
      position: relative;
    }

    .nav-item:hover {
      color: var(--primary-color, #2563eb);
    }

    .nav-item.active {
      color: var(--primary-color, #2563eb);
    }

    .nav-item.active::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background-color: var(--primary-color, #2563eb);
    }

    .action-buttons {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.5px;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    .btn-icon {
      background: transparent;
      border: 1px solid var(--primary-color, #2563eb);
      color: var(--primary-color, #2563eb);
    }

    .btn-icon:hover {
      background: var(--primary-color, #2563eb);
      color: var(--white, #ffffff);
    }

    .btn-menu {
      display: none;
      background: transparent;
      border: none;
      color: var(--text-dark, #1f2937);
      padding: 0.5rem;
    }

    .icon {
      width: 18px;
      height: 18px;
    }

    .mobile-nav {
      display: none;
      flex-direction: column;
      width: 100%;
      padding: 1rem;
      background: var(--white, #ffffff);
      border-top: 1px solid var(--gray-100, #f3f4f6);
      transform: translateY(-100%);
      transition: transform 0.3s ease;
    }

    .mobile-nav.open {
      transform: translateY(0);
    }

    .mobile-nav-item {
      color: var(--text-dark, #1f2937);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      padding: 0.75rem 0;
      border-bottom: 1px solid var(--gray-100, #f3f4f6);
    }

    .mobile-nav-item.active {
      color: var(--primary-color, #2563eb);
    }

    /* Hero Section */
    .hero {
      padding-top: 70px;
      background: linear-gradient(to right bottom, #f0f9ff, #e0f2fe);
      min-height: 50vh;
      display: flex;
      align-items: center;
    }

    .hero-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }

    .hero-content {
      max-width: 600px;
    }

    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      color: var(--text-dark, #1f2937);
      margin-bottom: 1.5rem;
      line-height: 1.2;
    }

    .hero-description {
      font-size: 1.25rem;
      color: var(--text-medium, #4b5563);
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
    }

    .btn-primary {
      background: var(--primary-color, #2563eb);
      color: var(--white, #ffffff);
      border: none;
      text-decoration: none;
    }

    .btn-primary:hover {
      background: var(--primary-dark, #1d4ed8);
    }

    .btn-outline {
      background: transparent;
      border: 1px solid var(--primary-color, #2563eb);
      color: var(--primary-color, #2563eb);
      text-decoration: none;
    }

    .btn-outline:hover {
      background: var(--primary-light, #dbeafe);
    }

    .hero-image {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .illustration {
      width: 100%;
      max-width: 400px;
      height: auto;
      color: var(--primary-color, #2563eb);
    }

    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .btn-icon span {
        display: none;
      }

      .btn-menu {
        display: flex;
      }

      .mobile-nav {
        display: flex;
      }

      .header-container {
        padding: 0 1rem;
      }

      .hero-container {
        flex-direction: column;
        padding: 2rem 1rem;
        text-align: center;
      }

      .hero-content {
        margin-bottom: 2rem;
      }

      .hero-title {
        font-size: 2.25rem;
      }

      .hero-actions {
        justify-content: center;
      }
    }
  `]
})
export class HeaderComponent {
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
  }
} 