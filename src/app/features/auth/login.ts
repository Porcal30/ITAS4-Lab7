import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">

      <div class="bg-white/10 backdrop-blur-lg p-8 rounded-2xl w-96 text-white shadow-xl">

        <h2 class="text-3xl font-bold text-center mb-6">
          🔐 Secure Login
        </h2>

        <form (ngSubmit)="onLogin()" class="space-y-4">

          <input
  type="text"
  placeholder="Username"
  [(ngModel)]="username"
  name="username"
  required
  class="w-full px-4 py-2 rounded-lg 
         bg-white/20 
         border border-white/30 
         text-white 
         placeholder-gray-200
         focus:outline-none focus:ring-2 focus:ring-white"
/>
       <input
  type="password"
  placeholder="Password"
  [(ngModel)]="password"
  name="password"
  required
  class="w-full px-4 py-2 rounded-lg 
         bg-white/20 
         border border-white/30 
         text-white 
         placeholder-gray-200
         focus:outline-none focus:ring-2 focus:ring-white"
/>
          <button
            type="submit"
            class="w-full bg-white text-purple-600 font-semibold py-2 rounded-lg hover:bg-gray-200"
          >
            Login
          </button>

        </form>

        <p class="text-xs mt-4 text-center opacity-70">
          Try: user / 1234 or admin / admin123
        </p>

      </div>
    </div>
  `
})
export class Login {

  username = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  onLogin() {
    const success = this.auth.login(this.username, this.password);

    if (!success) {
      this.toast.show('❌ Invalid credentials');
      return;
    }

    this.toast.show('✅ Login successful');

    const user = this.auth.getUser();

    this.router.navigate([
      user?.role === 'admin' ? '/admin' : '/dashboard'
    ]);
  }
}