import { Component, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styles: [`
    .navbar {
      background-color: #0084ff;
      box-shadow: 0 2px 10px rgba(0, 132, 255, 0.2);
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      width: 100%;
      height: 80px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      height: 100%;
    }
    
    .navbar-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 100%;
    }
    
    .navbar-brand {
      display: flex;
      align-items: center;
    }
    
    .brand-logo {
      display: flex;
      align-items: center;
      text-decoration: none;
    }
    
    .logo-img {
      height: 36px;
      width: 36px;
      margin-right: 0.75rem;
      stroke: white;
    }
    
    .brand-text {
      font-size: 1.4rem;
      font-weight: 700;
      color: white;
    }
    
    .mobile-menu-btn {
      display: none;
    }
    
    .menu-icon {
      width: 24px;
      height: 24px;
      color: white;
    }
    
    .desktop-menu {
      display: flex;
      gap: 2rem;
    }
    
    .nav-link {
      text-decoration: none;
      color: rgba(255, 255, 255, 0.9);
      font-weight: 500;
      font-size: 1rem;
      padding: 0.5rem 0.8rem;
      position: relative;
      transition: all 0.3s ease;
      border-radius: 0.375rem;
    }
    
    .nav-link:hover {
      color: white;
      background-color: rgba(255, 255, 255, 0.1);
      transform: translateY(-2px);
    }
    
    .nav-link.active {
      color: white;
      background-color: rgba(255, 255, 255, 0.15);
    }
    
    .nav-link.active::after {
      content: "";
      position: absolute;
      bottom: -2px;
      left: 0.5rem;
      right: 0.5rem;
      height: 2px;
      background-color: white;
    }
    
    .mobile-menu {
      display: none;
      padding: 1rem;
      background-color: white;
      border-top: 1px solid #eee;
    }
    
    .mobile-nav-link {
      display: block;
      text-decoration: none;
      color: #333;
      padding: 0.75rem 1rem;
      border-radius: 0.375rem;
      margin-bottom: 0.5rem;
      transition: all 0.2s ease;
    }
    
    .mobile-nav-link:hover,
    .mobile-nav-link.active {
      background-color: #f0f7ff;
      color: #0084ff;
      transform: translateX(3px);
    }
    
    .hidden {
      display: none;
    }
    
    @media (max-width: 768px) {
      .mobile-menu-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border: none;
        background: transparent;
        cursor: pointer;
      }
      
      .desktop-menu {
        display: none;
      }
      
      .mobile-menu {
        display: flex;
        flex-direction: column;
        background-color: #0084ff;
      }
      
      .mobile-nav-link {
        color: white;
      }
      
      .mobile-nav-link:hover,
      .mobile-nav-link.active {
        background-color: rgba(255, 255, 255, 0.15);
        color: white;
      }
    }
  `]
})
export class NavbarComponent {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('isLoggedIn') === 'true';
    }
    return false;
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('isLoggedIn');
      window.location.reload();
    }
  }

  isMenuOpen = false;
  isDarkMode = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    // Add dark mode implementation here
  }
} 