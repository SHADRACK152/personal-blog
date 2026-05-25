import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <a routerLink="/" class="flex items-center gap-2 group">
          <div class="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-on-primary">T</div>
          <span class="font-display text-xl font-bold text-on-surface group-hover:text-primary transition-colors">Trova</span>
        </a>

        <nav class="hidden md:flex items-center gap-8">
          <a routerLink="/" routerLinkActive="text-primary font-bold border-b-2 border-primary" [routerLinkActiveOptions]="{exact: true}" class="text-on-surface-variant hover:text-primary transition-colors pb-1">Blog</a>
          <a routerLink="/portfolio" routerLinkActive="text-primary font-bold border-b-2 border-primary" class="text-on-surface-variant hover:text-primary transition-colors pb-1">Portfolio</a>
          <a routerLink="/about" routerLinkActive="text-primary font-bold border-b-2 border-primary" class="text-on-surface-variant hover:text-primary transition-colors pb-1">About</a>
          <a routerLink="/contact" routerLinkActive="text-primary font-bold border-b-2 border-primary" class="text-on-surface-variant hover:text-primary transition-colors pb-1">Contact</a>
          <button routerLink="/contact" class="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-bold hover:glow-cobalt transition-all">Let's Talk</button>
        </nav>

        <div class="flex items-center gap-2">
          <button class="p-2 text-on-surface-variant hover:text-primary">
            <span class="material-symbols-outlined">search</span>
          </button>
          <button class="md:hidden p-2 text-on-surface-variant hover:text-primary">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <div class="hidden sm:block h-8 w-8 rounded-full bg-surface-container border border-white/10 overflow-hidden ml-2">
            <img src="https://picsum.photos/seed/trova_profile/100/100" alt="Avatar" class="w-full h-full object-cover">
          </div>
        </div>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {}
