import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../core/services/toast.service'; // ✅ added

@Component({
  standalone: true,
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 px-4">

      <div class="bg-white/80 backdrop-blur-md border border-gray-200 p-8 rounded-3xl shadow-2xl w-full max-w-md text-center">

        <!-- ✅ PROFILE PHOTO -->
        <img
          src="user.jfif"
          alt="Profile"
          class="w-24 h-24 mx-auto mb-4 rounded-full object-cover shadow-lg border-4 border-white"
        />

        <!-- Title -->
        <h2 class="text-3xl font-bold text-gray-800 mb-1">
          Dashboard
        </h2>

        <!-- Welcome -->
        <p class="text-gray-500 mb-6">
          Welcome back,
          <span class="font-semibold text-indigo-600">
            {{ auth.getUser()?.username }}
          </span>
        </p>

        <!-- Divider -->
        <div class="border-t border-gray-200 my-6"></div>

        <!-- Admin Button -->
        <button
          (click)="goAdmin()"
          class="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-200 mb-3"
        >
          🚀 Go to Admin Page
        </button>

        <!-- Logout Button -->
        <button
          (click)="logout()"
          class="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-95 transition-all duration-200"
        >
          🔒 Logout
        </button>

      </div>

    </div>
  `
})
export class Dashboard {

  constructor(
    public auth: AuthService,
    private router: Router,
    private toast: ToastService // ✅ added
  ) {
    // ✅ show toast when dashboard loads
    const user = this.auth.getUser();

    if (user) {
      this.toast.show(`👋 Welcome, ${user.username}!`);
    }
  }

  goAdmin() {
    this.router.navigate(['/admin']);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}