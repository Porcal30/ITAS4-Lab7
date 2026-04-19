import { Component } from '@angular/core';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    @if (toast.message()) {
      <div class="fixed bottom-5 right-5 bg-black text-white px-6 py-3 rounded-lg shadow-lg animate-bounce">
        {{ toast.message() }}
      </div>
    }
  `
})
export class Toast {
  constructor(public toast: ToastService) {}
}