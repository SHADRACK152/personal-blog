import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-surface-container-lowest border-t border-white/5 py-16">
      <div class="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-5 gap-12">
        <div class="md:col-span-2 space-y-6">
          <div class="flex items-center gap-2">
            <div class="w-6 h-6 rounded bg-primary flex items-center justify-center font-bold text-on-primary text-xs">T</div>
            <span class="font-display text-xl font-bold text-primary">Trova</span>
          </div>
          <p class="text-on-surface-variant text-sm max-w-sm">
            Engineered for technical storytelling. A digital space where complex systems architecture meets clean, functional design.
          </p>
          <p class="text-secondary-fixed-dim text-xs font-mono">
            © 2024 Trova. Engineered for technical storytelling.
          </p>
        </div>

        <div>
          <h4 class="font-display font-bold text-on-surface mb-6 uppercase text-xs tracking-widest">Platform</h4>
          <ul class="space-y-4 text-sm text-on-surface-variant">
            <li><a routerLink="/" class="hover:text-primary transition-colors">Blog</a></li>
            <li><a routerLink="/portfolio" class="hover:text-primary transition-colors">Portfolio</a></li>
            <li><a routerLink="/about" class="hover:text-primary transition-colors">About</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-display font-bold text-on-surface mb-6 uppercase text-xs tracking-widest">Resources</h4>
          <ul class="space-y-4 text-sm text-on-surface-variant">
            <li><a routerLink="/contact" class="hover:text-primary transition-colors">Contact</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">Newsletter</a></li>
            <li><a href="#" class="hover:text-primary transition-colors">Privacy</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-display font-bold text-on-surface mb-6 uppercase text-xs tracking-widest">Subscribe</h4>
          <p class="text-xs text-on-surface-variant mb-4">Weekly technical deep dives delivered to your inbox.</p>
          <form class="flex flex-col gap-2" (submit)="$event.preventDefault()">
            <input type="email" placeholder="Email address" class="bg-surface-container border border-white/10 rounded px-4 py-2 text-sm text-on-surface focus:border-primary outline-none transition-all">
            <button class="bg-white/5 hover:bg-white/10 border border-white/10 rounded py-2 text-sm font-bold transition-colors">Join Signal</button>
          </form>
        </div>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer {}
