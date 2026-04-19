import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service'; // ✅ added

@Component({
  standalone: true,
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">

      <div class="bg-gray-900/80 backdrop-blur-md border border-gray-700 p-8 rounded-3xl shadow-2xl w-full max-w-md text-center text-white">

        <!-- PROFILE PHOTO -->
        <img
          src="/porcal.jfif"
          alt="Profile"
          class="w-24 h-24 mx-auto mb-4 rounded-full object-cover shadow-lg border-4 border-yellow-400"
        />

        <!-- Title -->
        <h2 class="text-3xl font-bold text-yellow-400 mb-1">
          👑 Admin Panel
        </h2>

        <!-- Welcome -->
        <p class="text-gray-400 mb-4">
          Welcome back,
          <span class="font-semibold text-yellow-300">
            {{ auth.getUser()?.username }}
          </span>
        </p>

        <!-- Admin Badge -->
        <div class="inline-block bg-yellow-400/10 text-yellow-300 text-sm font-semibold px-4 py-1 rounded-full mb-6 border border-yellow-400/20">
          Admin Access
        </div>

        <!-- Divider -->
        <div class="border-t border-gray-700 my-6"></div>

        <!-- ACTION BUTTONS -->
        <div class="space-y-3">

          <!-- Go to Dashboard -->
          <button
            (click)="goDashboard()"
            class="w-full bg-gray-800 border border-gray-600 text-gray-200 py-2.5 rounded-xl font-medium hover:bg-gray-700 hover:border-gray-500 transition-all duration-200"
          >
            🔙 Back to Dashboard
          </button>

          <!-- Switch Role -->
          <button
            (click)="simulateUser()"
            class="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-200"
          >
            🔄 Switch to User
          </button>

          <!-- Logout -->
          <button
            (click)="logout()"
            class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-2.5 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-200"
          >
            🔒 Logout
          </button>

        </div>

      </div>

    </div>
  `
})
export class Admin {

  constructor(
    public auth: AuthService,
    private router: Router,
    private toast: ToastService // ✅ added
  ) {}

  goDashboard() {
    this.router.navigate(['/dashboard']);
  }

  simulateUser() {
    this.auth.login('user', '1234');

    // ✅ show toast when switching role
    this.toast.show('🔄 Switched to User Role');

    this.router.navigate(['/dashboard']);
  }

  logout() {
    this.auth.logout();

    // ✅ optional logout feedback (nice for demo)
    this.toast.show('👋 Logged out');

    this.router.navigate(['/login']);
  }
}