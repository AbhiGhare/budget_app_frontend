import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-archive-popup',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <div class="bg-gray-900 p-6 rounded-2xl shadow-2xl w-80 text-white">
        <h2 class="text-xl font-bold mb-4">📅 Archive Month</h2>
        <p class="mb-6 text-gray-300">
          Do you want to archive your last month’s budget data?
        </p>
        <div class="flex justify-end gap-4">
          <button (click)="cancel.emit()" class="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">Cancel</button>
          <button (click)="confirm.emit()" class="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700">Yes, Archive</button>
        </div>
      </div>
    </div>
  `
})
export class ArchivePopupComponent {
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
