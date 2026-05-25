import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './services/firebase';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main class="max-w-7xl mx-auto px-4 md:px-8 py-24 space-y-24">
      <header class="max-w-3xl space-y-6">
        <span class="text-secondary-fixed text-xs font-bold uppercase tracking-[0.2em] animate-pulse">Portfolio</span>
        <h1 class="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-none">
          My Work & <span class="text-primary italic">Worlds</span>
        </h1>
        <p class="text-lg md:text-xl text-on-surface-variant leading-relaxed">
          Exploring the intersection of high-performance engineering and visual storytelling. A collection of digital artifacts, technical expertise, and academic milestones.
        </p>
      </header>

      <!-- Projects -->
      <section class="space-y-12">
        <div class="flex justify-between items-end border-b border-white/10 pb-8">
          <div>
            <h2 class="text-3xl font-display font-bold">Project Archive</h2>
            <p class="text-on-surface-variant mt-2">Iterative experiments in code and design.</p>
          </div>
          <div class="hidden md:flex gap-4">
             <button class="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors"><span class="material-symbols-outlined">chevron_left</span></button>
             <button class="p-3 border border-white/10 rounded-full hover:bg-white/5 transition-colors"><span class="material-symbols-outlined">chevron_right</span></button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8">
          @for (project of projects(); track project.id) {
            <!-- Project Card -->
            <article class="glass-card rounded-2xl overflow-hidden group border-white/5 hover:border-primary/20 transition-all">
               <div class="aspect-video relative overflow-hidden">
                  <img [src]="project.imageUrl" [alt]="project.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                  <div class="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
                  <div class="absolute top-4 left-4">
                     <span class="text-[8px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/20 text-primary backdrop-blur-md rounded border border-primary/20">{{project.type}}</span>
                  </div>
               </div>
               <div class="p-8 space-y-6">
                  <h3 class="text-2xl font-display font-bold text-primary group-hover:text-white transition-colors">{{project.title}}</h3>
                  <p class="text-on-surface-variant text-sm leading-relaxed line-clamp-3">{{project.description}}</p>
                  <div class="flex flex-wrap gap-2">
                     @for (tag of project.tags; track tag) {
                        <span class="text-[10px] font-mono uppercase bg-white/5 px-2 py-1 rounded">{{tag}}</span>
                     }
                  </div>
                  @if (project.link) {
                    <div class="flex gap-4 pt-4">
                       <a [href]="project.link" target="_blank" class="flex-1 text-center bg-primary text-on-primary py-2 rounded-lg font-bold text-sm hover:glow-cobalt transition-all">Launch Artifact</a>
                    </div>
                  }
               </div>
            </article>
          } @empty {
            <div class="md:col-span-3 py-24 text-center opacity-30 italic font-mono uppercase text-xs tracking-widest">
               Archive processing... No artifacts returned.
            </div>
          }
        </div>
      </section>

      <!-- Education & Skills -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12">
         <!-- Education Column -->
         <div class="lg:col-span-5 space-y-12">
            <h2 class="text-3xl font-display font-bold flex items-center gap-3">
               <span class="material-symbols-outlined text-primary">school</span>
               Education
            </h2>
            <div class="space-y-6">
               <div class="glass-card p-6 rounded-2xl border-l-4 border-l-secondary-fixed hover:bg-white/5 transition-colors">
                  <span class="text-[10px] font-mono uppercase text-on-surface-variant">2018 - 2022</span>
                  <h4 class="text-xl font-display font-bold mt-1">B.Sc. Computer Science</h4>
                  <p class="text-on-surface-variant text-sm">MIT • Specialization in Distributed Systems</p>
               </div>
               <div class="glass-card p-6 rounded-2xl border-l-4 border-l-secondary-fixed hover:bg-white/5 transition-colors">
                  <span class="text-[10px] font-mono uppercase text-on-surface-variant">2022 - 2023</span>
                  <h4 class="text-xl font-display font-bold mt-1">Advanced Design Systems</h4>
                  <p class="text-on-surface-variant text-sm">Stanford d.school • Professional Cert</p>
               </div>
            </div>

            <h2 class="text-3xl font-display font-bold flex items-center gap-3 pt-8">
               <span class="material-symbols-outlined text-primary">verified_user</span>
               Certifications
            </h2>
            <div class="grid grid-cols-2 gap-4">
               <div class="glass-card p-6 rounded-2xl text-center space-y-2">
                  <span class="material-symbols-outlined text-primary">cloud_done</span>
                  <p class="text-xs font-bold leading-tight uppercase">AWS Solutions Architect</p>
               </div>
               <div class="glass-card p-6 rounded-2xl text-center space-y-2">
                  <span class="material-symbols-outlined text-primary">terminal</span>
                  <p class="text-xs font-bold leading-tight uppercase">Rust Expert Cert</p>
               </div>
            </div>
         </div>

         <!-- Skills Column -->
         <div class="lg:col-span-7">
            <div class="glass-card p-8 rounded-3xl h-full space-y-12">
               <h2 class="text-3xl font-display font-bold flex items-center gap-3">
                  <span class="material-symbols-outlined text-primary">architecture</span>
                  Skills Matrix
               </h2>
               
               <div class="space-y-10">
                  <div class="space-y-3">
                     <div class="flex justify-between items-end">
                        <span class="font-bold text-sm tracking-widest uppercase">Systems Architecture</span>
                        <span class="text-primary font-mono text-xs">95%</span>
                     </div>
                     <div class="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full bg-primary glow-cobalt" style="width: 95%"></div>
                     </div>
                  </div>
                  
                  <div class="space-y-3">
                     <div class="flex justify-between items-end">
                        <span class="font-bold text-sm tracking-widest uppercase">Frontend Engineering</span>
                        <span class="text-primary font-mono text-xs">88%</span>
                     </div>
                     <div class="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full bg-primary glow-cobalt" style="width: 88%"></div>
                     </div>
                  </div>

                  <div class="space-y-3">
                     <div class="flex justify-between items-end">
                        <span class="font-bold text-sm tracking-widest uppercase">UI/UX Design</span>
                        <span class="text-primary font-mono text-xs">82%</span>
                     </div>
                     <div class="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full bg-primary glow-cobalt" style="width: 82%"></div>
                     </div>
                  </div>

                  <div class="space-y-3">
                     <div class="flex justify-between items-end">
                        <span class="font-bold text-sm tracking-widest uppercase">DevOps & Cloud</span>
                        <span class="text-primary font-mono text-xs">90%</span>
                     </div>
                     <div class="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div class="h-full bg-primary glow-cobalt" style="width: 90%"></div>
                     </div>
                  </div>
               </div>

               <div class="pt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div class="text-center">
                     <div class="text-2xl font-display font-bold text-primary">12+</div>
                     <div class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Languages</div>
                  </div>
                  <div class="text-center">
                     <div class="text-2xl font-display font-bold text-primary">45k</div>
                     <div class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Commits</div>
                  </div>
                  <div class="text-center">
                     <div class="text-2xl font-display font-bold text-primary">08</div>
                     <div class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Shipped Apps</div>
                  </div>
                  <div class="text-center">
                     <div class="text-2xl font-display font-bold text-primary">03</div>
                     <div class="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Patents</div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <!-- CTA -->
      <section class="glass-card rounded-3xl p-12 md:p-24 relative overflow-hidden group">
         <div class="absolute -right-24 -bottom-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
         <div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div class="max-w-2xl space-y-6">
               <h2 class="text-4xl md:text-5xl font-display font-bold leading-tight">Want to know the human behind the code?</h2>
               <p class="text-on-surface-variant text-lg">Discover my philosophies on technology, the books that shaped me, and my journey into the digital frontier.</p>
            </div>
            <button routerLink="/about" class="bg-primary text-on-primary px-12 py-5 rounded-2xl font-bold flex items-center gap-3 shrink-0 hover:glow-cobalt transition-all">
               Read My Story
               <span class="material-symbols-outlined">arrow_forward</span>
            </button>
         </div>
      </section>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Portfolio {
  projects = signal<any[]>([]);

  async ngOnInit() {
    this.loadProjects();
  }

  async loadProjects() {
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      this.projects.set(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      console.error('Failed to load projects', e);
    }
  }
}
