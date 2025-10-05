import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expense, Salary } from '../../shared/models/budget.model';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  // private apiUrl = 'http://localhost:5000/api';
   private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient, private auth: AuthService) {}

  private get userId(): string {
    return this.auth.getUser()?.id; // MongoDB uses _id
  }

  // ---- Salary ----
  getSalary(): Observable<Salary> {
    return this.http.get<Salary>(`${this.apiUrl}/salary/${this.userId}`);
  }

  saveSalary(salary: Salary): Observable<Salary> {
    if (salary._id) {
      return this.http.put<Salary>(`${this.apiUrl}/salary/${salary._id}`, salary);
    } else {
      return this.http.post<Salary>(`${this.apiUrl}/salary`, { ...salary, userId: this.userId });
    }
  }

  // ---- Expenses ----
  getExpenses(): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.apiUrl}/expenses/${this.userId}`);
  }

  addExpense(expense: Expense): Observable<Expense> {
    return this.http.post<Expense>(`${this.apiUrl}/expenses`, { ...expense, userId: this.userId });
  }

  updateExpense(expense: Expense): Observable<Expense> {
    return this.http.put<Expense>(`${this.apiUrl}/expenses/${expense._id}`, expense);
  }

  deleteExpense(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/expenses/${id}`);
  }
}
