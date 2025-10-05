import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BudgetService } from '../../core/services/budget.service';
import { Expense } from '../../shared/models/budget.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-monthly-report',
  imports: [CommonModule, HttpClientModule],
  template: `
    <div class="min-h-screen p-8 bg-gradient-to-br from-black via-neutral-950 to-zinc-900 flex flex-col gap-14">

      <!-- Title -->
      <h2 class="text-5xl font-extrabold text-center text-transparent bg-clip-text 
                 bg-gradient-to-r from-gray-100 via-gray-400 to-gray-200 drop-shadow-lg animate-fade-in">
        📊 Monthly Report
      </h2>

      <!-- Daily Card -->
      <div class="premium-card border-l-4 border-gray-500 shadow-gray-600/20">
        <h3 class="card-title text-gray-200">📅 Daily Expenses</h3>
        <div class="stats-grid">
          <div class="stat-box bg-gradient-to-br from-red-900/40 to-black border-red-400/30">
            <h4>Total Expenses</h4>
            <p class="value text-red-400">₹{{ dailyExpense }}</p>
          </div>
          <div class="stat-box bg-gradient-to-br from-green-900/40 to-black border-green-400/30">
            <h4>Remaining</h4>
            <p class="value text-green-400">₹{{ dailyRemaining }}</p>
          </div>
        </div>
        <div class="list">
          <div *ngFor="let e of dailyExpenses; let i = index"
               class="list-item group"
               [style.animation-delay]="(i * 0.08)+'s'">
            <div>
              <span class="item-date">{{ e.date }}</span>
              <span class="item-desc">{{ e.description }}</span>
            </div>
            <div class="item-amount" [ngClass]="e.mode==='expense' ? 'text-red-400' : 'text-green-400'">
              {{ e.mode==='expense' ? '-₹'+e.amount : '+₹'+e.amount }}
            </div>
          </div>
        </div>
      </div>

      <!-- Secret Card -->
      <div class="premium-card border-l-4 border-gray-500 shadow-gray-600/20">
        <h3 class="card-title text-gray-200">🔐 Secret Expenses</h3>
        <div class="stats-grid">
          <div class="stat-box bg-gradient-to-br from-red-900/40 to-black border-red-400/30">
            <h4>Total Expenses</h4>
            <p class="value text-red-400">₹{{ secretExpense }}</p>
          </div>
          <div class="stat-box bg-gradient-to-br from-green-900/40 to-black border-green-400/30">
            <h4>Remaining</h4>
            <p class="value text-green-400">₹{{ secretRemaining }}</p>
          </div>
        </div>
        <div class="list">
          <div *ngFor="let e of secretExpenses; let i = index"
               class="list-item group"
               [style.animation-delay]="(i * 0.08)+'s'">
            <div>
              <span class="item-date">{{ e.date }}</span>
              <span class="item-desc">{{ e.description }}</span>
            </div>
            <div class="item-amount" [ngClass]="e.mode==='expense' ? 'text-red-400' : 'text-green-400'">
              {{ e.mode==='expense' ? '-₹'+e.amount : '+₹'+e.amount }}
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Premium Card */
    .premium-card {
      padding: 2rem;
      border-radius: 1.5rem;
      background: rgba(15,15,15,0.9);
      backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 20px 50px rgba(0,0,0,0.8);
      transition: all .3s ease;
    }
    .premium-card:hover { transform: translateY(-6px) scale(1.01); }

    .card-title { font-size: 1.5rem; font-weight: 700; margin-bottom: 1.25rem; }

    /* Stats grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .stat-box {
      padding: 1.5rem;
      border-radius: 1.2rem;
      border: 1px solid rgba(255,255,255,0.08);
      text-align:center;
      transition: all .3s ease;
    }
    .stat-box:hover { transform: translateY(-4px) scale(1.05); }

    .stat-box h4 { color: #9ca3af; font-size: .95rem; margin-bottom: .3rem; font-weight:500; }
    .value { font-weight: 800; font-size: 1.7rem; text-shadow: 0 0 8px rgba(255,255,255,0.2); }

    /* Expense List */
    .list { display:flex; flex-direction:column; gap: 1rem; }
    .list-item {
      display:flex;
      align-items:center;
      justify-content:space-between;
      padding:1.2rem;
      border-radius:1.2rem;
      background: rgba(30,30,30,0.9);
      border: 1px solid rgba(255,255,255,0.06);
      transition: all .25s ease;
      opacity: 0;
      animation: slideUp 0.5s ease forwards;
    }
    .list-item:hover { transform: translateY(-4px); background: rgba(40,40,40,0.9); box-shadow: 0 15px 35px rgba(0,0,0,0.7); }

    .item-date { display:block; color:#9ca3af; font-size:.85rem; }
    .item-desc { display:block; font-weight:600; color:#e5e5e5; margin-top:.2rem; }

    .item-amount { font-weight:700; font-size:1.2rem; transition: transform .2s ease; }
    .list-item:hover .item-amount { transform: scale(1.1); }

    /* Animations */
    .animate-fade-in { animation: fadeIn 1s ease both; }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: 1fr; }
      .value { font-size: 1.3rem; }
    }
  `]
})
export class MonthlyReportComponent {
  dailyExpenses: Expense[] = [];
  secretExpenses: Expense[] = [];
  dailyExpense = 0;
  secretExpense = 0;
  dailyRemaining = 0;
  secretRemaining = 0;
  salaryDaily = 0;
  salarySecret = 0;

  constructor(private service: BudgetService) { this.load(); }

  load() {
    this.service.getSalary().subscribe((s:any) => {
      if (s) {
        this.salaryDaily = s.daily ?? 0;
        this.salarySecret = s.secret ?? 0;
      }

      this.service.getExpenses().subscribe(exps => {
        this.dailyExpenses = exps.filter(e => e.type === 'daily')
          .sort((a,b)=> new Date(b.date).getTime()-new Date(a.date).getTime());
        this.secretExpenses = exps.filter(e => e.type === 'secret')
          .sort((a,b)=> new Date(b.date).getTime()-new Date(a.date).getTime());

        this.dailyExpense = this.dailyExpenses.filter(e => e.mode === 'expense').reduce((sum, e) => sum + e.amount, 0);
        const dailyIncome = this.dailyExpenses.filter(e => e.mode === 'income').reduce((sum, e) => sum + e.amount, 0);
        this.dailyRemaining = this.salaryDaily - this.dailyExpense + dailyIncome;

        this.secretExpense = this.secretExpenses.filter(e => e.mode === 'expense').reduce((sum, e) => sum + e.amount, 0);
        const secretIncome = this.secretExpenses.filter(e => e.mode === 'income').reduce((sum, e) => sum + e.amount, 0);
        this.secretRemaining = this.salarySecret - this.secretExpense + secretIncome;
      });
    });
  }
}
