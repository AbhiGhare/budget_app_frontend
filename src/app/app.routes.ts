import { Routes } from '@angular/router';
import { SalaryInputComponent } from './features/salary-input/salary-input.component';
import { DailyBudgetComponent } from './features/daily-budget/daily-budget.component';
import { SecretBudgetComponent } from './features/secret-budget/secret-budget.component';
import { MonthlyReportComponent } from './features/monthly-report/monthly-report.component';
import { LoginComponent } from './features/auth/login.component';
// import { RegisterComponent } from './features/auth/register.component';
import { AuthGuard } from './core/services/auth.guard';
import { RegisterComponent } from './features/auth/register.component';
import { AdminComponent } from './features/admin/admin.component';
// import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'salary', component: SalaryInputComponent, canActivate: [AuthGuard] },
  { path: 'daily', component: DailyBudgetComponent, canActivate: [AuthGuard] },
  { path: 'secret', component: SecretBudgetComponent, canActivate: [AuthGuard] },
  { path: 'report', component: MonthlyReportComponent, canActivate: [AuthGuard] },
  { path: 'admin', component: AdminComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];
