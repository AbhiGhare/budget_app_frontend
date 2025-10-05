import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  trigger,
  transition,
  style,
  animate,
  query,
} from '@angular/animations';
import { environment } from '../../../environments/environment';

@Component({
  standalone: true,
  selector: 'app-admin',
  imports: [CommonModule],
  animations: [
    trigger('listAnimation', [
      transition(':enter', [
        query(':self', [
          style({ opacity: 0, transform: 'translateY(15px)' }),
          animate(
            '400ms ease-out',
            style({ opacity: 1, transform: 'translateY(0)' })
          ),
        ]),
      ]),
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 })),
      ]),
    ]),
  ],
  template: `
    <div
      class="p-6 min-h-screen bg-gradient-to-br from-black via-gray-900 to-neutral-950 text-white "
    >
      <h1
        class="text-4xl font-extrabold mb-8 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent tracking-wide animate-pulse"
      >
        👑 Admin Dashboard
      </h1>

      @if (users.length) {
      <div [@listAnimation]>
        @for (user of users; track user._id) {
        <div
          class="border border-gray-700 p-6 mb-8 rounded-3xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-xl hover:shadow-green-500/20 transition duration-300 ease-in-out"
          [@fadeIn]
        >
          <!-- User Info -->
          <h2 class="font-bold text-2xl text-green-400 drop-shadow-sm">
            {{ user.username }}
          </h2>
          <p class="text-gray-400">
            Role: <span class="font-semibold">{{ user.role || 'user' }}</span>
          </p>
          <p class="text-pink-400">
            Password: {{ user.debugPlain || 'hidden' }}
          </p>

          <!-- Admin actions -->
          <div class="mt-5 flex flex-wrap gap-4">
            <button
              (click)="
                changeRole(user._id, user.role === 'admin' ? 'user' : 'admin')
              "
              class="px-4 py-2 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-md transition transform hover:scale-105"
            >
              {{
                user.role === 'admin'
                  ? '⬇️ Demote to User'
                  : '⬆️ Promote to Admin'
              }}
            </button>

            <button
              (click)="deleteUser(user._id)"
              class="px-4 py-2 rounded-xl font-semibold bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 shadow-md transition transform hover:scale-105"
            >
              🗑️ Delete User
            </button>

            <button
              (click)="resetPassword(user._id)"
              class="px-4 py-2 rounded-xl font-semibold bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black shadow-md transition transform hover:scale-105"
            >
              🔑 Reset Password
            </button>
          </div>

          <!-- Salaries -->
          <h3 class="mt-6 font-semibold text-lg text-blue-400">💰 Salaries</h3>
          <ul class="list-disc ml-6 text-gray-200 space-y-1">
            @for (s of salaries; track s._id) { @if (s.userId === user._id) {
            <li class="hover:text-blue-300 transition">
              {{ s.month }} → ₹{{ s.amount }}
            </li>
            } }
          </ul>

          <!-- Expenses -->
          <h3 class="mt-6 font-semibold text-lg text-red-400">📉 Expenses</h3>
          <ul class="list-disc ml-6 text-gray-200 space-y-1">
            @for (e of expenses; track e._id) { @if (e.userId === user._id) {
            <li class="hover:text-red-300 transition">
              {{ e.date }} → {{ e.type }} | {{ e.mode }} : ₹{{ e.amount }}
            </li>
            } }
          </ul>
        </div>
        }
      </div>
      } @else {
      <p class="text-gray-400 animate-pulse">⏳ Loading admin data...</p>
      }
    </div>
  `,
  styles: [
    `
      h1,
      h2,
      h3 {
        font-family: 'Inter', sans-serif;
      }
    `,
  ],
})
export class AdminComponent implements OnInit {
  users: any[] = [];
  salaries: any[] = [];
  expenses: any[] = [];
  private apiUrl = `${environment.apiUrl}`;
  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<any>(`${this.apiUrl}/admin/users`).subscribe({
      next: (res) => {
        this.users = res.users;
        this.salaries = res.salaries;
        this.expenses = res.expenses;
      },
      error: () => alert('❌ Admin access denied'),
    });
  }

  changeRole(id: string, role: string) {
    this.http
      .put(`${this.apiUrl}/admin/users/${id}/role`, { role })
      .subscribe({
        next: () => {
          alert(`✅ Role changed to ${role}`);
          this.loadData();
        },
        error: () => alert('❌ Failed to change role'),
      });
  }

  deleteUser(id: string) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    this.http.delete(`${this.apiUrl}/admin/users/${id}`).subscribe({
      next: () => {
        alert('🗑️ User deleted');
        this.loadData();
      },
      error: () => alert('❌ Failed to delete user'),
    });
  }

  resetPassword(id: string) {
    const newPass = prompt('Enter new password:');
    if (!newPass) return;

    this.http
      .put(`${this.apiUrl}/admin/users/${id}/reset-password`, {
        newPassword: newPass,
      })
      .subscribe({
        next: () => alert('🔑 Password reset successful'),
        error: () => alert('❌ Failed to reset password'),
      });
  }
}
