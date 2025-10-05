import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastMessage, ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div *ngFor="let t of toasts; trackBy: trackById"
           class="toast"
           [ngClass]="[t.type, t.removing ? 'slide-out' : 'slide-in']">
        <div class="toast-content">
          {{ t.text }}
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 9999;
      pointer-events: none;
    }

    .toast {
      min-width: 200px;
      max-width: 300px;
      padding: 12px 16px;
      border-radius: 16px;
      font-weight: 500;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: white;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      opacity: 0;
      transform: translateY(30px) scale(0.95);
      pointer-events: auto;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    }

    .toast-content {
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }

    /* Toast Colors - iOS soft tones */
    .success { background: rgba(52, 199, 89, 0.9); }  /* green */
    .error   { background: rgba(255, 59, 48, 0.9); }  /* red */
    .info    { background: rgba(0, 122, 255, 0.9); }  /* blue */

    /* Animations */
    .slide-in {
      animation: slideIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .slide-out {
      animation: slideOut 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    @keyframes slideIn {
      from { opacity: 0; transform: translateY(30px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes slideOut {
      from { opacity: 1; transform: translateY(0) scale(1); }
      to { opacity: 0; transform: translateY(20px) scale(0.95); }
    }
  `]
})
export class ToastComponent {
  toasts: ToastMessage[] = [];

  constructor(private toastService: ToastService) {
    this.toastService.toasts$.subscribe(list => this.toasts = list);
  }

  trackById(index: number, item: ToastMessage) {
    return item.id;
  }
}
