import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  selector: 'app-login',
  template: `
    <div class="min-h-screen flex items-center justify-center 
                bg-gradient-to-br from-gray-900 via-black to-gray-950 p-6">
      
      <!-- Glass Card -->
      <div class="w-full max-w-md relative bg-white/10 backdrop-blur-2xl border border-white/20
                  rounded-3xl shadow-2xl p-8 space-y-6 animate-fade-in">

        <!-- Glow Border -->
        <div class="absolute inset-0 rounded-3xl border border-transparent 
                    bg-gradient-to-r from-green-500/30 via-white/5 to-green-700/30 
                    opacity-50 blur-xl"></div>

        <!-- Title -->
        <div class="relative z-10 text-center">
          <h2 class="text-4xl font-extrabold text-white drop-shadow-md animate-slide-down">
            Welcome Back
          </h2>
          <p class="text-gray-400 mt-2">Login to access your budget dashboard</p>
        </div>

        <!-- Reactive Form -->
        <form [formGroup]="loginForm" (ngSubmit)="onLogin()" 
              class="relative z-10 flex flex-col gap-4">

          <!-- Username -->
          <input formControlName="username" placeholder="Username"
                 class="w-full px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 
                        border border-white/20 shadow-md focus:ring-2 focus:ring-green-500 
                        focus:outline-none transition duration-300" />
          <div *ngIf="loginForm.get('username')?.touched && loginForm.get('username')?.invalid"
               class="text-red-400 text-sm">⚠️ Username is required</div>

          <!-- Password -->
          <input formControlName="password" type="password" placeholder="Password"
                 class="w-full px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 
                        border border-white/20 shadow-md focus:ring-2 focus:ring-green-400 
                        focus:outline-none transition duration-300" />
          <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid"
               class="text-red-400 text-sm">⚠️ Password is required</div>

          <!-- Button -->
          <button type="submit" [disabled]="loginForm.invalid" 
                  class="w-full py-3 rounded-2xl font-semibold text-white shadow-lg
                         bg-gradient-to-r from-green-500 to-emerald-600
                         hover:scale-105 transform transition duration-300
                         disabled:opacity-40 disabled:cursor-not-allowed">
            🚀 Login
          </button>
        </form>

        <!-- Register link -->
        <p class="relative z-10 mt-4 text-sm text-center text-gray-300">
          Don’t have an account?
          <a routerLink="/register" class="text-green-400 hover:text-green-300 underline transition">Register</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in {
      animation: fadeIn 1s ease-in-out;
    }
    .animate-slide-down {
      animation: slideDown 1s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
  imports: [CommonModule, RouterModule, ReactiveFormsModule]
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, private toast:ToastService) {
    // ✅ Build reactive form with validation
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onLogin() {
    if (this.loginForm.invalid) return;

    const { username, password } = this.loginForm.value;
    this.auth.login(username, password).subscribe({
      next: () => {
        this.loginForm.reset();
        this.toast.show('success', '✅ Login successful!');
        const user = this.auth.getUser();
        if (user?.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/salary']);
          this.toast.show('info', '🎉 Welcome back! Let’s manage your budget efficiently.');
        }
      },
      error: () => {
        this.toast.show('error', '❌ Wrong username or password!');
      }
    });
  }
}
