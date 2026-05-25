import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from './services/firebase';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (post(); as p) {
      <main class="animate-in fade-in duration-700">
        <!-- Hero Header -->
        <header class="relative h-[500px] flex items-center justify-center overflow-hidden">
          <div class="absolute inset-0">
             <img [src]="p.coverImage || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000'" class="w-full h-full object-cover opacity-20">
             <div class="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/80 to-surface"></div>
          </div>
          <div class="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
             <span class="px-4 py-1.5 bg-primary/10 rounded-full text-xs font-bold uppercase tracking-widest text-primary border border-primary/20">{{p.category}}</span>
             <h1 class="text-4xl md:text-6xl font-display font-bold tracking-tighter text-balance">{{p.title}}</h1>
             <div class="flex items-center justify-center gap-6 text-sm text-on-surface-variant font-mono">
                <span>By Trova Admin</span>
                <span>•</span>
                <span>{{p.createdAt?.toDate() | date:'longDate'}}</span>
             </div>
          </div>
        </header>

        <!-- Content -->
        <article class="max-w-3xl mx-auto px-4 py-24 space-y-12">
           <div class="prose prose-invert prose-primary max-w-none text-on-surface-variant leading-relaxed text-lg" [innerHTML]="p.content"></div>
           
           <footer class="pt-24 border-t border-white/10">
              <div class="glass-card p-12 rounded-3xl flex flex-col md:flex-row items-center gap-8">
                 <img src="https://picsum.photos/seed/trova_profile/100/100" class="w-24 h-24 rounded-full border-2 border-primary">
                 <div class="space-y-4 text-center md:text-left">
                    <h4 class="text-xl font-display font-bold">About the Author</h4>
                    <p class="text-sm opacity-70">Trova is a systems architect and technical writer focused on the intersection of edge computing and modern frontend design systems.</p>
                    <div class="flex justify-center md:justify-start gap-4">
                       <a href="#" class="text-primary hover:underline text-xs font-bold uppercase tracking-widest">LinkedIn</a>
                       <a href="#" class="text-primary hover:underline text-xs font-bold uppercase tracking-widest">GitHub</a>
                    </div>
                 </div>
              </div>
           </footer>
        </article>
      </main>
    } @else if (loading()) {
      <div class="min-h-screen flex items-center justify-center">
         <span class="animate-spin material-symbols-outlined text-primary text-5xl">sync</span>
      </div>
    } @else {
      <div class="min-h-screen flex flex-col items-center justify-center space-y-6">
         <h1 class="text-4xl font-display font-bold">Signal Lost (404)</h1>
         <p class="text-on-surface-variant">The requested coordinate does not exist in the archive.</p>
         <button routerLink="/" class="text-primary font-bold uppercase tracking-widest text-xs border-b border-primary pb-1">Return to Base</button>
      </div>
    }
  `,
  styles: [`
    :host ::ng-deep .prose p { margin-bottom: 2rem; }
    :host ::ng-deep .prose h2 { font-family: var(--font-display); font-size: 2rem; font-weight: 700; margin-top: 3rem; margin-bottom: 1.5rem; color: white; }
    :host ::ng-deep .prose h3 { font-family: var(--font-display); font-size: 1.5rem; font-weight: 700; margin-top: 2.5rem; margin-bottom: 1rem; color: var(--color-primary); }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogDetail {
  route = inject(ActivatedRoute);
  post = signal<any | null>(null);
  loading = signal(true);

  async ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) this.loadPost(slug);
    });
  }

  async loadPost(slug: string) {
    this.loading.set(true);
    try {
      const q = query(
        collection(db, 'posts'),
        where('slug', '==', slug),
        limit(1)
      );
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        this.post.set(snapshot.docs[0].data());
      } else {
        this.post.set(null);
      }
    } catch (e) {
      console.error('Failed to load post', e);
    } finally {
      this.loading.set(false);
    }
  }
}
