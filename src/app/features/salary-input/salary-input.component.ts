import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { BudgetService } from '../../core/services/budget.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Salary } from '../../shared/models/budget.model';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  selector: 'app-salary-input',
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule],
  template: `
    <div
      class="min-h-screen flex items-center justify-center p-6 
                bg-gradient-to-br from-black via-gray-900 to-neutral-950"
    >
      <div
        class="w-full max-w-md relative overflow-hidden 
                  bg-white/10 backdrop-blur-2xl border border-white/10
                  rounded-3xl shadow-2xl p-8 space-y-8 animate-fade-in"
      >
        <!-- Glow Border -->
        <div
          class="absolute inset-0 rounded-3xl border border-transparent 
                    bg-gradient-to-r from-orange-500/40 via-white/5 to-orange-700/40
                    opacity-50 blur-xl"
        ></div>

        <!-- Title -->
        <div class="relative z-10 text-center">
          <h1 class="text-3xl font-extrabold text-white drop-shadow-md">
            Monthly Budget
          </h1>
          <p class="text-gray-400 text-sm">
            Set salary, daily, and secret budgets
          </p>
        </div>

        <!-- Form -->
        <form
          [formGroup]="salaryForm"
          (ngSubmit)="save()"
          class="relative z-10 space-y-6"
        >
          <!-- Monthly Salary -->
          <div>
            <label class="block text-gray-300 font-medium mb-2"
              >Monthly Salary</label
            >
            <input
              type="number"
              formControlName="amount"
              placeholder="Enter your monthly salary"
              class="w-full rounded-2xl px-4 py-3 bg-white/10 text-white placeholder-gray-400
                     border border-white/20 shadow-md focus:ring-2 focus:ring-orange-500 focus:outline-none 
                     transition"
            />
            <div
              class="text-red-400 text-sm mt-1"
              *ngIf="f['amount'].touched && f['amount'].invalid"
            >
              <span *ngIf="f['amount'].errors?.['required']"
                >⚠️ Monthly Salary is required</span
              >
              <span *ngIf="f['amount'].errors?.['min']"
                >⚠️ Minimum salary should be 100</span
              >
            </div>
          </div>

          <!-- Daily Budget -->
          <div>
            <label class="block text-gray-300 font-medium mb-2"
              >Daily Budget</label
            >
            <input
              type="number"
              formControlName="daily"
              placeholder="Enter daily budget"
              class="w-full rounded-2xl px-4 py-3 bg-white/10 text-white placeholder-gray-400
                     border border-white/20 shadow-md focus:ring-2 focus:ring-orange-400 focus:outline-none 
                     transition"
            />
            <div
              class="text-red-400 text-sm mt-1"
              *ngIf="f['daily'].touched && f['daily'].invalid"
            >
              <span *ngIf="f['daily'].errors?.['required']"
                >⚠️ Daily Budget is required</span
              >
              <span *ngIf="f['daily'].errors?.['min']"
                >⚠️ Daily budget should be at least 100</span
              >
            </div>
          </div>

          <!-- Secret Budget -->
          <div>
            <label class="block text-gray-300 font-medium mb-2"
              >Secret Budget</label
            >
            <input
              type="number"
              formControlName="secret"
              placeholder="Enter secret budget"
              class="w-full rounded-2xl px-4 py-3 bg-white/10 text-white placeholder-gray-400
                     border border-white/20 shadow-md focus:ring-2 focus:ring-orange-300 focus:outline-none 
                     transition"
            />
            <div
              class="text-red-400 text-sm mt-1"
              *ngIf="f['secret'].touched && f['secret'].invalid"
            >
              <span *ngIf="f['secret'].errors?.['required']"
                >⚠️ Secret Budget is required</span
              >
              <span *ngIf="f['secret'].errors?.['min']"
                >⚠️ Secret budget should be at least 50</span
              >
            </div>
          </div>

          <!-- Save Button -->
          <button
            type="submit"
            [disabled]="salaryForm.invalid"
            class="w-full relative z-10 bg-gradient-to-r from-orange-500 to-red-600 
                   text-white font-semibold py-3 rounded-2xl shadow-lg 
                   hover:scale-105 transform transition duration-300
                   hover:from-orange-600 hover:to-red-700 disabled:opacity-40"
          >
            Save Budget
          </button>
        </form>

        <!-- Info -->
        <div
          class="relative z-10 bg-black/40 p-4 rounded-xl text-gray-300 text-sm text-center shadow-inner"
        >
          🔒 Your budget data is stored securely
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .animate-fade-in {
        animation: fadeIn 1s ease-in-out;
      }
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class SalaryInputComponent implements OnInit {
  salaryForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: BudgetService,
    private toast: ToastService
  ) {}

  ngOnInit() {
    const today = new Date();
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
    const currentMonth = `${year}-${month}`;
    this.salaryForm = this.fb.group({
      month: [currentMonth],
      amount: [0, [Validators.required, Validators.min(100)]], // Monthly Salary min 100
      daily: [0, [Validators.required, Validators.min(100)]], // Daily Budget min 100
      secret: [null, [Validators.min(100)]], // Optional, but min 100 if filled
    });

    // If you want to load saved salary values
    // this.service.getSalary().subscribe(salary => {
    //   if (salary) this.salaryForm.patchValue(salary);
    // });
  }

  get f() {
    return this.salaryForm.controls;
  }

  save() {
    if (this.salaryForm.invalid) {
      this.toast.show('error', '⚠️ Please fill all fields correctly!');
      return;
    }

    const salary: Salary = this.salaryForm.value;
    this.service.saveSalary(salary).subscribe({
      next: (saved) => {
        // this.salaryForm.patchValue(saved);
        this.toast.show('success', '✅ Budget saved successfully!');
      },
      error: (err) => {
        console.error(err);
        this.toast.show('error', '❌ Failed to save budget!');
      },
    });
  }
}
