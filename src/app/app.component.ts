import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './core/services/auth.service';
import { ArchivePopupComponent } from './shared/components/archive-popup.component';
import { ReportService } from './core/services/report.service';
import { ToastComponent } from './shared/components/toast.component';
import { ToastService } from './core/services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule, ArchivePopupComponent,ToastComponent],
  providers: [ReportService],
  template: `
    <!-- Main Container -->
    <div class="min-h-screen flex flex-col bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#000000] text-gray-200 ">

      <!-- Navbar -->
      <nav *ngIf="isLoggedIn"
           class="sticky top-0 z-50 w-full backdrop-blur-xl border-b border-white/10 shadow-lg bg-white/5">
        <div class="max-w-7xl mx-auto px-6">
          <div class="flex justify-between items-center h-16">

            <!-- Left Logo -->
            <h1 class="text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent tracking-wide">
              💎 BudgetPro
            </h1>

            <!-- Nav Links (Desktop) -->
            <div class="hidden md:flex space-x-4">
              <a routerLink="/salary" routerLinkActive="active-nav" class="nav-btn">💰 Salary</a>
              <a routerLink="/daily" routerLinkActive="active-nav" class="nav-btn">📅 Daily</a>
              <a routerLink="/secret" routerLinkActive="active-nav" class="nav-btn">🔐 Secret</a>
              <a routerLink="/report" routerLinkActive="active-nav" class="nav-btn">📊 Report</a>
              <a routerLink="/admin" *ngIf="auth.isAdmin()" routerLinkActive="active-nav" class="nav-btn">👑 Admin</a>
            </div>

            <!-- Right Actions -->
            <div class="flex items-center space-x-3">
              <button (click)="logout()"
                class="hidden sm:inline-flex px-4 py-2 rounded-full text-sm font-semibold 
                       bg-gradient-to-r from-red-500 via-red-600 to-red-700 hover:brightness-110 text-white shadow-lg transition">
                🚪 Logout
              </button>

              <!-- Mobile Menu Button -->
              <button (click)="toggleMenu()" class="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition">
                <svg class="h-6 w-6 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path *ngIf="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 6h16M4 12h16M4 18h16"/>
                  <path *ngIf="mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="mobileMenuOpen" class="md:hidden bg-black/70 backdrop-blur-xl border-t border-white/10 shadow-lg">
          <div class="px-4 py-4 flex flex-col space-y-3">
            <a routerLink="/salary" routerLinkActive="active-nav" class="nav-btn">💰 Salary</a>
            <a routerLink="/daily" routerLinkActive="active-nav" class="nav-btn">📅 Daily</a>
            <a routerLink="/secret" routerLinkActive="active-nav" class="nav-btn">🔐 Secret</a>
            <a routerLink="/report" routerLinkActive="active-nav" class="nav-btn">📊 Report</a>
            <a routerLink="/admin" *ngIf="auth.isAdmin()" routerLinkActive="active-nav" class="nav-btn">👑 Admin</a>
            <button (click)="logout()"
              class="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-red-500 to-red-700 text-white shadow-lg">
              🚪 Logout
            </button>
          </div>
        </div>
      </nav>

      <!-- Routed Pages -->
      <main class="flex-1 flex justify-center items-start py-0 animate-fade-in">
        <div class="w-full max-w-3xl">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>

    <!-- Archive Popup -->
    <app-archive-popup 
      *ngIf="showArchivePopup"
      (confirm)="archiveMonth()"
      (cancel)="showArchivePopup=false">
    </app-archive-popup>

    <app-toast></app-toast>
  `,
  styles: [`
    .nav-btn {
      @apply px-4 py-2 rounded-full text-sm font-medium transition duration-300;
      background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.1));
      backdrop-filter: blur(6px);
      border: 1px solid rgba(255,255,255,0.1);
    }
    .nav-btn:hover {
      @apply text-white scale-105;
      background: linear-gradient(135deg, #3b82f6, #06b6d4);
      box-shadow: 0 0 12px rgba(59,130,246,0.6);
    }
    .active-nav {
      @apply text-white font-semibold;
      background: linear-gradient(135deg, #ff7a18, #af002d 85%);
      box-shadow: 0 0 15px rgba(255,122,24,0.5);
    }
    .animate-fade-in {
      animation: fadeIn 0.9s ease-in-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class AppComponent implements OnInit {
  mobileMenuOpen = false;
  showArchivePopup = false;

  constructor(public auth: AuthService, private router: Router, private reportService: ReportService, private toast:ToastService) {}

  ngOnInit() {
    this.checkForMonthChange();
  }

  get isLoggedIn() {
    return this.auth.isLoggedIn();
  }

  checkForMonthChange() {
    const lastMonth = localStorage.getItem('lastMonth');
    const now = new Date();
    const currentMonth = `${now.getFullYear()}-${now.getMonth()+1}`;

    if (lastMonth && lastMonth !== currentMonth) {
      this.showArchivePopup = true;
    }
    localStorage.setItem('lastMonth', currentMonth);
  }

  archiveMonth() {
    this.reportService.archiveMonth().subscribe({
      next: () => {
        alert('✅ Last month archived successfully!');
        this.showArchivePopup = false;
        this.router.navigate(['/report']);
      },
      error: () => {
        alert('⚠️ Error archiving month');
        this.showArchivePopup = false;
      }
    });
  }

  toggleMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
