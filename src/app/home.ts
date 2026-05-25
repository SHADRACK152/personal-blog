import { ChangeDetectionStrategy, Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from './services/firebase';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <main>
      <!-- Hero -->
      @if (featuredPost(); as post) {
        <section class="relative h-[650px] flex items-end pb-24 overflow-hidden">
          <div class="absolute inset-0 z-0">
            <img [src]="post.coverImage || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000'" alt="Hardware" class="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-1000">
            <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-transparent"></div>
          </div>

          <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
            <div class="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
                <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Featured Insight
              </div>
              <h1 class="text-5xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] text-balance">
                {{post.title}}
              </h1>
              <p class="text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed text-balance">
                {{post.summary}}
              </p>
              <button [routerLink]="['/blog', post.slug]" class="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:glow-cobalt transition-all group">
                Read Deep Dive
                <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>
      } @else {
        <!-- Fallback Hero -->
        <section class="relative h-[600px] flex items-end pb-16 overflow-hidden">
          <div class="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" alt="Hardware" class="w-full h-full object-cover opacity-40">
            <div class="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent"></div>
          </div>

          <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
            <div class="max-w-3xl space-y-6">
               <h1 class="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-none text-balance">
                The Architecture of Modern Web Platforms
              </h1>
              <p class="text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed text-balance">
                Engineering for the next generation of web applications. Exploring systems architecture and high-performance design.
              </p>
            </div>
          </div>
        </section>
      }

      <!-- Tech Chronicles -->
      <section class="max-w-7xl mx-auto px-4 md:px-8 py-32 space-y-16">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-12">
          <div class="space-y-3">
            <h2 class="text-4xl md:text-5xl font-display font-bold tracking-tight">Signal Stream</h2>
            <p class="text-on-surface-variant text-lg">Detailed technical reports and architectural research.</p>
          </div>
          <div class="flex flex-wrap gap-3 text-sm">
            <button class="px-6 py-2.5 rounded-xl bg-primary text-on-primary font-bold shadow-lg">Newest</button>
            <button class="px-6 py-2.5 rounded-xl bg-white/5 text-on-surface-variant border border-white/10 hover:border-primary/30 transition-colors">Popular</button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          @if (latestPosts().length > 0) {
            <!-- Featured Article -->
            <article [routerLink]="['/blog', latestPosts()[0].slug]" class="md:col-span-8 glass-card rounded-3xl overflow-hidden group cursor-pointer h-full flex flex-col border-white/5 hover:border-primary/20 transition-all">
              <div class="aspect-video overflow-hidden relative">
                <img [src]="latestPosts()[0].coverImage || 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-surface-container/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div class="p-10 flex-grow space-y-6">
                <div class="flex gap-4 items-center">
                  <span class="px-3 py-1 bg-primary/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">{{latestPosts()[0].category}}</span>
                  <span class="text-[10px] font-mono opacity-50">{{latestPosts()[0].createdAt?.toDate() | date:'longDate'}}</span>
                </div>
                <h3 class="text-3xl md:text-4xl font-display font-bold group-hover:text-primary transition-colors leading-tight">{{latestPosts()[0].title}}</h3>
                <p class="text-on-surface-variant leading-relaxed line-clamp-3 text-lg opacity-80">
                  {{latestPosts()[0].summary}}
                </p>
                <div class="pt-8 border-t border-white/5 flex items-center justify-between text-sm text-on-surface-variant">
                  <div class="flex items-center gap-3">
                     <div class="w-8 h-8 rounded-full bg-surface-container border border-white/10 overflow-hidden">
                        <img src="https://picsum.photos/seed/trova_profile/100/100" class="w-full h-full object-cover">
                     </div>
                     <span class="font-bold">Trova Admin</span>
                  </div>
                  <div class="text-primary font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    Expand Signal
                    <span class="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </div>
            </article>

            <!-- Sidebar Articles -->
            <div class="md:col-span-4 flex flex-col gap-8">
              @for (post of latestPosts().slice(1, 3); track post.id) {
                <article [routerLink]="['/blog', post.slug]" class="glass-card rounded-3xl p-8 space-y-6 group cursor-pointer hover:border-primary/30 transition-all">
                  <div class="flex justify-between items-start">
                     <span class="text-[10px] font-bold uppercase tracking-widest text-secondary-fixed bg-secondary-fixed/10 px-3 py-1 rounded-full">{{post.category}}</span>
                     <span class="text-[10px] font-mono opacity-50">{{post.createdAt?.toDate() | date:'shortDate'}}</span>
                  </div>
                  <h3 class="text-xl font-display font-bold group-hover:text-primary transition-colors leading-snug">{{post.title}}</h3>
                  <p class="text-sm text-on-surface-variant line-clamp-2 opacity-70 leading-relaxed">{{post.summary}}</p>
                  <div class="text-[10px] text-primary font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Read Report <span class="material-symbols-outlined text-xs">arrow_forward</span>
                  </div>
                </article>
              }

              <div class="glass-card rounded-3xl p-10 bg-primary/2 border-primary/20 flex flex-col items-center text-center space-y-6 relative overflow-hidden">
                <div class="absolute -right-8 -top-8 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                <span class="material-symbols-outlined text-primary text-5xl">alternate_email</span>
                <div class="space-y-2">
                   <h3 class="text-2xl font-display font-bold">Signal Intel</h3>
                   <p class="text-sm text-on-surface-variant leading-relaxed">Join 2,400+ engineers receiving weekly architectural deep-dives.</p>
                </div>
                <form class="w-full flex flex-col gap-3" (submit)="$event.preventDefault()">
                   <input type="email" placeholder="Email coordinates" class="w-full bg-surface-container text-sm px-6 py-4 rounded-xl outline-none border border-white/5 focus:border-primary transition-all">
                   <button class="w-full bg-primary text-on-primary py-4 rounded-xl font-bold hover:glow-cobalt transition-all">Join Archive</button>
                </form>
              </div>
            </div>
          } @else {
            <div class="md:col-span-12 py-32 text-center glass-card rounded-3xl border-dashed border-2 border-white/5">
               <p class="text-on-surface-variant font-mono uppercase text-xs tracking-[0.3em] opacity-30 animate-pulse">Scanning for signals... No content published yet.</p>
            </div>
          }
        </div>
      </section>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Home implements OnInit {
  latestPosts = signal<any[]>([]);
  featuredPost = signal<any | null>(null);

  async ngOnInit() {
    this.loadPosts();
  }

  async loadPosts() {
    try {
      const q = query(
        collection(db, 'posts'),
        where('status', '==', 'published'),
        orderBy('createdAt', 'desc'),
        limit(4)
      );
      const snapshot = await getDocs(q);
      const posts = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      this.latestPosts.set(posts);
      if (posts.length > 0) this.featuredPost.set(posts[0]);
    } catch (e) {
      console.error('Failed to load home posts', e);
    }
  }
}
