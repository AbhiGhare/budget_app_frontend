import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BudgetService } from '../../core/services/budget.service';
import { Expense } from '../../shared/models/budget.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-secret-budget',
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule],
  template: `
    <div class="min-h-screen p-8 flex flex-col gap-10 
                bg-gradient-to-br from-black via-gray-950 to-neutral-900 text-white">

      <!-- Title -->
      <h2 class="text-center text-4xl font-extrabold tracking-wide 
                 bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent 
                 animate-fade-in">
        🔒 Secret Budget
      </h2>

      <!-- Totals -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="relative overflow-hidden p-6 rounded-3xl 
                    bg-gradient-to-br from-yellow-500/10 via-orange-500/5 to-transparent
                    backdrop-blur-xl border border-yellow-400/20 shadow-xl hover:scale-105 transition">
          <h3 class="text-gray-400 font-medium">Total Balance</h3>
          <p class="text-4xl font-extrabold text-yellow-400 mt-2">₹{{ total }}</p>
        </div>

        <div class="relative overflow-hidden p-6 rounded-3xl 
                    bg-gradient-to-br from-green-500/10 via-emerald-500/5 to-transparent
                    backdrop-blur-xl border border-green-400/20 shadow-xl hover:scale-105 transition">
          <h3 class="text-gray-400 font-medium">Remaining</h3>
          <p class="text-4xl font-extrabold text-emerald-400 mt-2">₹{{ remaining }}</p>
        </div>
      </div>

      <!-- Add Expense -->
      <div class="relative bg-white/10 backdrop-blur-2xl border border-white/10 
                  p-6 rounded-3xl shadow-lg space-y-4 animate-slide-up">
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
      <div class="space-y-4">
        <div *ngFor="let e of dailyExpenses; let i = index" 
             class="flex items-center justify-between p-5 rounded-2xl
                    bg-gradient-to-r from-gray-800/70 via-black/60 to-gray-900/70
                    backdrop-blur-xl border border-white/10 shadow-lg
                    hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-400/10
                    transition duration-300 animate-slide-up"
             [style.animation-delay]="(i * 0.1)+'s'">

          <!-- Left: Icon + Info -->
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 flex items-center justify-center rounded-xl 
                        text-2xl font-bold shadow-md"
                 [ngClass]="e.mode==='expense' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'">
              {{ e.mode === 'expense' ? '−' : '+' }}
            </div>
            <div>
              <p class="font-semibold text-lg">{{ e.description }}</p>
              <p class="text-xs text-gray-400">{{ e.date }}</p>
            </div>
          </div>

          <!-- Right: Amount + Action -->
          <div class="flex items-center gap-3">
            <p class="text-xl font-extrabold"
               [ngClass]="e.mode==='expense' ? 'text-red-400' : 'text-green-400'">
              ₹{{ e.amount }}
            </p>
            <button (click)="delete(e._id)"
              class="bg-gradient-to-r from-red-500 to-red-700 text-white px-4 py-2 rounded-full 
                     hover:scale-110 hover:shadow-red-500/30 transition text-xs font-semibold">
              ✖ Delete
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
export class SecretBudgetComponent implements OnInit {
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
      type: ['secret'],
      date: [new Date().toISOString().slice(0,10)]
    });

    this.load();
  }

  get f() {
    return this.expenseForm.controls;
  }

  load() {
    this.service.getSalary().subscribe((s:any) => {
      this.total = s.secret ?? 0;
      this.service.getExpenses().subscribe(exps => {
        this.dailyExpenses = exps
          .filter(e => e.type === 'secret')
          .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        this.remaining = this.total + this.dailyExpenses
          .reduce((sum, e) => sum + (e.mode==='income'? e.amount : -e.amount), 0);
      });
    });
  }

  addExpense() {
    if (this.expenseForm.invalid) return;

    const expense: Expense = this.expenseForm.value;
    this.service.addExpense(expense).subscribe(() => {
      this.load();
      // Reset form and clear validation errors
      this.expenseForm.reset({
        description: '',
        amount: 0,
        mode: 'expense',
        type: 'secret',
        date: new Date().toISOString().slice(0,10)
      });
      this.expenseForm.markAsPristine();
      this.expenseForm.markAsUntouched();
    });
  }

  delete(id?: string) {
    if (id) this.service.deleteExpense(id).subscribe(() => this.load());
  }
}
