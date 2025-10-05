import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  selector: 'app-register',
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-950 p-6">
      <!-- Glass Card -->
      <div class="w-full max-w-md relative bg-white/10 backdrop-blur-2xl border border-white/20
                  rounded-3xl shadow-2xl p-8 space-y-6 animate-fade-in">

        <!-- Glow Border -->
        <div class="absolute inset-0 rounded-3xl border border-transparent 
                    bg-gradient-to-r from-blue-500/30 via-white/5 to-indigo-700/30 
                    opacity-50 blur-xl"></div>

        <!-- Title -->
        <div class="relative z-10 text-center">
          <h2 class="text-4xl font-extrabold text-white drop-shadow-md animate-slide-down">Create Account</h2>
          <p class="text-gray-400 mt-2">Join us to manage your budget smarter</p>
        </div>

        <!-- Form -->
        <form [formGroup]="registerForm" (ngSubmit)="onRegister()" class="relative z-10 flex flex-col gap-4">

          <!-- Username -->
          <input formControlName="username" placeholder="Username"
                 class="w-full px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 
                        border border-white/20 shadow-md focus:ring-2 focus:ring-blue-500 
                        focus:outline-none transition duration-300" />
          <div *ngIf="registerForm.controls['username'].touched && registerForm.controls['username'].invalid"
               class="text-red-400 text-sm">
            <span *ngIf="registerForm.controls['username'].errors?.['required']">⚠️ Username is required</span>
            <span *ngIf="registerForm.controls['username'].errors?.['minlength']">⚠️ Min 3 characters</span>
          </div>

          <!-- Password -->
          <input formControlName="password" type="password" placeholder="Password"
                 class="w-full px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 
                        border border-white/20 shadow-md focus:ring-2 focus:ring-blue-400 
                        focus:outline-none transition duration-300" />
          <div *ngIf="registerForm.controls['password'].touched && registerForm.controls['password'].invalid"
               class="text-red-400 text-sm">
            <span *ngIf="registerForm.controls['password'].errors?.['required']">⚠️ Password is required</span>
            <span *ngIf="registerForm.controls['password'].errors?.['minlength']">⚠️ Min 6 characters</span>
          </div>

          <!-- Confirm Password -->
          <input formControlName="confirmPassword" type="password" placeholder="Confirm Password"
                 class="w-full px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-gray-400 
                        border border-white/20 shadow-md focus:ring-2 focus:ring-blue-400 
                        focus:outline-none transition duration-300" />
          <div *ngIf="registerForm.hasError('mismatch') && registerForm.controls['confirmPassword'].touched"
               class="text-red-400 text-sm">
            ⚠️ Passwords do not match
          </div>

          <!-- Button -->
          <button type="submit" [disabled]="registerForm.invalid"
                  class="w-full py-3 rounded-2xl font-semibold text-white shadow-lg
                         bg-gradient-to-r from-blue-500 to-indigo-600
                         hover:scale-105 transform transition duration-300 disabled:opacity-40 disabled:cursor-not-allowed">
            ✨ Register
          </button>
        </form>

        <!-- Login link -->
        <p class="relative z-10 mt-4 text-sm text-center text-gray-300">
          Already have an account?
          <a routerLink="/login" class="text-blue-400 hover:text-blue-300 underline transition">Login</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn 1s ease-in-out; }
    .animate-slide-down { animation: slideDown 1s ease-out; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
  `],
  imports: [ReactiveFormsModule, CommonModule, RouterModule]
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router,private toast:ToastService) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  onRegister() {
    if (this.registerForm.invalid) return;

    const { username, password } = this.registerForm.value;
    this.auth.register(username, password).subscribe({
      next: () => {
        this.toast.show('success', '✅ Registration successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
         if (err.error?.code === 11000) {
          this.toast.show('error', '⚠️ Username already exists!');
        } else {
          this.toast.show('error', '❌ Error registering user');
        }
      }
    });
  }
}
