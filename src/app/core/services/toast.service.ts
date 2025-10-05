import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'info';
  text: string;
  removing?: boolean; // ✅ for exit animation
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toasts: ToastMessage[] = [];
  private toastSubject = new BehaviorSubject<ToastMessage[]>([]);
  toasts$ = this.toastSubject.asObservable();

  private counter = 0;

  show(type: 'success' | 'error' | 'info', text: string, duration: number = 3000) {
    const id = ++this.counter;
    const toast: ToastMessage = { id, type, text };

    this.toasts.push(toast);
    this.toastSubject.next([...this.toasts]);

    setTimeout(() => this.remove(id), duration);
  }

  remove(id: number) {
    const toast = this.toasts.find(t => t.id === id);
    if (!toast) return;

    toast.removing = true;
    this.toastSubject.next([...this.toasts]);

    // Wait for animation to finish (400ms)
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
      this.toastSubject.next([...this.toasts]);
    }, 400);
  }
}
