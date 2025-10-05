import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BudgetService } from '../../core/services/budget.service';
import { Expense } from '../../shared/models/budget.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-daily-budget',
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule],
  template: `
    <div class="p-8 min-h-screen flex flex-col gap-10 
                bg-gradient-to-br from-black via-gray-900 to-emerald-950 text-white ">

      <!-- Title -->
      <h2 class="text-4xl font-extrabold text-center 
                 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent 
                 tracking-wide animate-fade-in">
        💰 Daily Budget
      </h2>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-6 rounded-3xl shadow-2xl animate-slide-up
                    bg-gradient-to-br from-green-500/10 to-transparent
                    backdrop-blur-2xl border border-green-400/30 hover:scale-[1.02] transition">
          <h3 class="text-sm opacity-80">Total Budget</h3>
          <p class="text-5xl font-bold text-green-400 mt-2">₹{{ total }}</p>
        </div>

        <div class="p-6 rounded-3xl shadow-2xl animate-slide-up
                    bg-gradient-to-br from-green-500/10 to-transparent
                    backdrop-blur-2xl border border-green-400/30 hover:scale-[1.02] transition">
          <h3 class="text-sm opacity-80">Remaining</h3>
          <p class="text-5xl font-bold text-emerald-300 mt-2">₹{{ remaining }}</p>
        </div>
      </div>

      <!-- Add Expense -->
      <div class="p-6 rounded-3xl shadow-2xl animate-fade-in
                  bg-gradient-to-br from-gray-900/70 to-black/30 backdrop-blur-xl border border-white/10">
        <form [formGroup]="expenseForm" (ngSubmit)="addExpense()"
              class="flex flex-col md:flex-row gap-4 items-center flex-wrap">

          <!-- Description -->
          <input type="text" placeholder="Description"
                 formControlName="description"
                 class="flex-1 px-4 py-3 rounded-2xl bg-black/50 text-white placeholder-gray-400
                        focus:ring-2 focus:ring-green-400 focus:outline-none transition w-full md:w-32"
          />
          <div *ngIf="f['description'].touched && f['description'].invalid" class="text-red-400 text-sm">
            <span *ngIf="f['description'].errors?.['required']">⚠️ Description is required</span>
            <span *ngIf="f['description'].errors?.['minlength']">⚠️ Minimum 3 characters required</span>
          </div>

          <!-- Amount -->
          <input type="number" placeholder="Amount"
                 formControlName="amount"
                 class="px-4 py-3 rounded-2xl bg-black/50 text-white placeholder-gray-400
                        focus:ring-2 focus:ring-green-400 focus:outline-none transition w-full md:w-32"
          />
          <div *ngIf="f['amount'].touched && f['amount'].invalid" class="text-red-400 text-sm">
            <span *ngIf="f['amount'].errors?.['required']">⚠️ Amount is required</span>
            <span *ngIf="f['amount'].errors?.['min']">⚠️ Amount must be at least 1</span>
          </div>

          <!-- Mode -->
          <select formControlName="mode"
                  class="px-4 py-3 rounded-2xl bg-black/50 text-white
                         focus:ring-2 focus:ring-green-400 focus:outline-none transition w-full md:w-40">
            <option value="expense" class="text-black">Expense</option>
            <option value="income" class="text-black">Income</option>
          </select>
          <div *ngIf="f['mode'].touched && f['mode'].invalid" class="text-red-400 text-sm">
            ⚠️ Mode is required
          </div>

          <!-- Submit -->
          <button type="submit"
                  [disabled]="expenseForm.invalid"
                  class="px-8 py-3 rounded-2xl font-semibold shadow-lg 
                         bg-gradient-to-r from-green-500 to-emerald-600 
                         hover:scale-105 hover:shadow-green-500/30 transition duration-300">
            ➕ Add
          </button>
        </form>
      </div>

      <!-- Expense List -->
      <div class="flex flex-col gap-5">
        <div *ngFor="let e of dailyExpenses; let i = index"
             class="p-6 rounded-3xl shadow-xl animate-slide-up
                    bg-gradient-to-br from-gray-800/60 via-black/40 to-transparent
                    backdrop-blur-lg border border-white/10 flex items-center justify-between
                    transform transition hover:scale-[1.03] hover:shadow-green-400/20 duration-500"
             [style.animation-delay]="(i * 0.08)+'s'">

          <div>
            <p class="font-semibold text-white text-lg">{{ e.description }}</p>
            <p class="text-xs text-gray-400">{{ e.date }}</p>
          </div>

          <div class="flex items-center gap-4">
            <p class="text-xl font-bold"
               [ngClass]="e.mode==='expense' ? 'text-red-400' : 'text-green-400'">
              {{ e.mode==='expense' ? '-₹'+e.amount : '+₹'+e.amount }}
            </p>
            <button (click)="delete(e._id)"
                    class="px-5 py-2 rounded-full text-sm font-medium shadow-md 
                           bg-gradient-to-r from-red-500 to-red-700 text-white 
                           hover:scale-110 hover:shadow-red-500/30 transform transition duration-300">
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in { animation: fadeIn 1s ease-in-out; }
    .animate-slide-up { animation: slideUp 0.8s ease-in-out; }
    @keyframes fadeIn { from { opacity:0; transform: translateY(10px); } to { opacity:1; transform: translateY(0); } }
    @keyframes slideUp { from { opacity:0; transform: translateY(30px); } to { opacity:1; transform: translateY(0); } }
  `]
})
export class DailyBudgetComponent implements OnInit {
  expenseForm!: FormGroup;
  total = 0;
  remaining = 0;
  dailyExpenses: Expense[] = [];

  constructor(private fb: FormBuilder, private service: BudgetService) {}

  ngOnInit() {
    this.expenseForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(3)]],
      amount: [0, [Validators.required, Validators.min(1)]],
      mode: ['expense', Validators.required],
      type: ['daily'],
      date: [new Date().toISOString().slice(0,10)]
    });

    this.load();
  }

  get f() {
    return this.expenseForm.controls;
  }

  load() {
    this.service.getSalary().subscribe((s:any) => {
      this.total = s?.daily ?? 0;
      this.service.getExpenses().subscribe(exps => {
        this.dailyExpenses = exps
          .filter(e => e.type === 'daily')
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        this.remaining = this.total + this.dailyExpenses
          .reduce((sum, e) => sum + (e.mode==='income' ? e.amount : -e.amount), 0);
      });
    });
  }

  addExpense() {
    if (this.expenseForm.invalid) return;

    const expense: Expense = this.expenseForm.value;
    this.service.addExpense(expense).subscribe(() => {
    // Reload the list
    this.load();

    // Reset form values
    this.expenseForm.reset({
      description: '',
      amount: 0,
      mode: 'expense',
      type: 'daily',
      date: new Date().toISOString().slice(0,10)
    });

    // Clear all validation states
    this.expenseForm.markAsPristine();
    this.expenseForm.markAsUntouched();
  });
  }

  delete(id?: string) {
    if (id) this.service.deleteExpense(id).subscribe(() => this.load());
  }
}
