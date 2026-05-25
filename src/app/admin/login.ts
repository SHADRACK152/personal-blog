import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { isAdminSignal, login, userSignal } from '../services/firebase';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-surface-container-lowest px-4">
      <div class="max-w-md w-full glass-card p-12 rounded-3xl space-y-8 text-center border-white/10 shadow-2xl">
        <div class="inline-flex w-16 h-16 rounded-2xl bg-primary flex items-center justify-center font-bold text-on-primary text-3xl">T</div>
        <div class="space-y-2">
          <h1 class="text-3xl font-display font-bold">Trova Admin</h1>
          <p class="text-on-surface-variant">Authenticated access only.</p>
        </div>

        @if (user() && !isAdmin()) {
          <div class="p-4 bg-error/20 text-error rounded-xl text-sm font-bold border border-error/20">
            Access Denied. Your account does not have admin privileges.
          </div>
        }

        <button 
          (click)="handleLogin()"
          class="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-on-surface transition-all active:scale-95"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" class="w-5 h-5" alt="Google">
          Sign in with Google
        </button>

        <p class="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant opacity-50">
          Authorized personnel only. All access is logged.
        </p>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminLogin {
  user = userSignal;
  isAdmin = isAdminSignal;
  router = inject(Router);

  constructor() {
    effect(() => {
      if (this.isAdmin()) {
        this.router.navigate(['/admin/dashboard']);
      }
    });
  }

  async handleLogin() {
    try {
      await login();
    } catch (e) {
      console.error('Login failed', e);
    }
  }
}
