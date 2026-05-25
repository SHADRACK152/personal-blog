import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { logout, userSignal } from '../services/firebase';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <div class="min-h-screen bg-surface-container-lowest flex">
      <!-- Admin Sidebar -->
      <aside class="w-64 border-r border-white/5 bg-surface-container-low flex flex-col fixed inset-y-0">
        <div class="h-16 flex items-center px-8 border-b border-white/5">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded bg-primary flex items-center justify-center font-bold text-on-primary text-xs">T</div>
            <span class="font-display font-bold text-white tracking-widest uppercase text-xs">Admin Core</span>
          </div>
        </div>

        <nav class="flex-grow p-4 space-y-2">
          <a routerLink="dashboard" routerLinkActive="bg-primary/10 text-primary border-primary" class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-on-surface-variant font-bold text-sm border-l-4 border-transparent">
            <span class="material-symbols-outlined text-lg">dashboard</span>
            Dashboard
          </a>
          <a routerLink="posts" routerLinkActive="bg-primary/10 text-primary border-primary" class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-on-surface-variant font-bold text-sm border-l-4 border-transparent">
            <span class="material-symbols-outlined text-lg">article</span>
            Posts
          </a>
          <a routerLink="projects" routerLinkActive="bg-primary/10 text-primary border-primary" class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-on-surface-variant font-bold text-sm border-l-4 border-transparent">
            <span class="material-symbols-outlined text-lg">architecture</span>
            Portfolio
          </a>
          <a routerLink="inquiries" routerLinkActive="bg-primary/10 text-primary border-primary" class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all text-on-surface-variant font-bold text-sm border-l-4 border-transparent">
            <span class="material-symbols-outlined text-lg">inbox</span>
            Inquiries
          </a>
        </nav>

        <div class="p-4 border-t border-white/5">
          <div class="flex items-center gap-3 px-4 py-3">
             <img [src]="user()?.photoURL" class="w-8 h-8 rounded-full border border-primary/30" alt="Avatar">
             <div class="overflow-hidden">
                <p class="text-xs font-bold text-on-surface truncate">{{user()?.displayName}}</p>
                <button (click)="logout()" class="text-[10px] text-on-surface-variant hover:text-error transition-colors uppercase tracking-widest font-bold">Logout</button>
             </div>
          </div>
        </div>
      </aside>

      <!-- Main Content Area -->
      <main class="flex-grow ml-64 p-8">
        <router-outlet />
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminLayout {
  user = userSignal;
  logout = logout;
}
