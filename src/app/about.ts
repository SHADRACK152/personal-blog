import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <main class="max-w-7xl mx-auto px-4 md:px-8 py-32 space-y-24">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <!-- Portrait -->
        <div class="md:col-span-5 flex justify-center">
          <div class="relative group">
            <div class="circuit-border p-3 bg-surface-container-low transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(30,111,255,0.2)]">
               <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600" alt="Trova Portrait" class="grayscale hover:grayscale-0 transition-all duration-700 object-cover w-full aspect-[3/4] max-w-sm">
            </div>
            <div class="absolute -bottom-6 -left-6 w-24 h-24 border-l-2 border-b-2 border-secondary-fixed opacity-30 pointer-events-none"></div>
          </div>
        </div>

        <!-- Content -->
        <div class="md:col-span-7 space-y-12">
          <div class="space-y-4">
             <span class="text-secondary-fixed text-xs font-bold uppercase tracking-[0.3em] bg-secondary-fixed/10 px-4 py-1.5 rounded-full">Est. 2024</span>
             <h1 class="text-5xl md:text-7xl font-display font-bold leading-none tracking-tighter">
                Trova <span class="text-on-surface-variant font-thin">|</span> <span class="text-on-surface">Tech Writer & Software Engineer</span>
             </h1>
          </div>

          <div class="space-y-8 text-on-surface-variant text-lg leading-relaxed max-w-2xl">
             <p>
                I specialize in bridging the gap between high-level software architecture and editorial storytelling. With a focus on performance-driven development and technical documentation, I translate complex systems into human-centric narratives.
             </p>
             <p>
                My approach combines the precision of engineering with the clarity of technical writing, ensuring that every project is not just functional, but deeply understood by its audience.
             </p>
          </div>

          <!-- Stats -->
          <div class="grid grid-cols-3 gap-8 p-8 glass-card rounded-2xl border border-white/5 max-w-xl">
             <div class="space-y-1">
                <span class="text-3xl font-display font-bold text-secondary-fixed">12+</span>
                <p class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Articles</p>
             </div>
             <div class="space-y-1">
                <span class="text-3xl font-display font-bold text-primary">8</span>
                <p class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Projects</p>
             </div>
             <div class="space-y-1">
                <span class="text-3xl font-display font-bold text-tertiary">5</span>
                <p class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Certs</p>
             </div>
          </div>

          <div class="flex flex-wrap gap-4 pt-4">
             <button class="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-3 hover:glow-cobalt transition-all">
                <span class="material-symbols-outlined">download</span>
                Download Resume
             </button>
             <button routerLink="/contact" class="bg-transparent border border-white/20 hover:bg-white/5 px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all">
                <span class="material-symbols-outlined">calendar_today</span>
                Book a Call
             </button>
          </div>
        </div>
      </div>

      <!-- Interest Section -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-24">
         <div class="glass-card p-10 rounded-3xl space-y-6 hover:border-primary/30 transition-colors group">
            <span class="material-symbols-outlined text-primary text-4xl group-hover:scale-110 transition-transform">code</span>
            <div class="space-y-3">
               <h3 class="text-xl font-display font-bold tracking-tight">Technical Core</h3>
               <p class="text-on-surface-variant text-sm leading-relaxed">React, TypeScript, Node.js, and Distributed Systems architecture.</p>
            </div>
         </div>

         <div class="glass-card p-10 rounded-3xl space-y-6 hover:border-secondary-fixed transition-colors group">
            <span class="material-symbols-outlined text-secondary-fixed text-4xl group-hover:scale-110 transition-transform">terminal</span>
            <div class="space-y-3">
               <h3 class="text-xl font-display font-bold tracking-tight">Writer Persona</h3>
               <p class="text-on-surface-variant text-sm leading-relaxed">Technical deep-dives, API documentation, and DevEx strategy.</p>
            </div>
         </div>

         <div class="glass-card p-10 rounded-3xl space-y-6 hover:border-tertiary transition-colors group">
            <span class="material-symbols-outlined text-tertiary text-4xl group-hover:scale-110 transition-transform">auto_awesome</span>
            <div class="space-y-3">
               <h3 class="text-xl font-display font-bold tracking-tight">Aesthetic Focus</h3>
               <p class="text-on-surface-variant text-sm leading-relaxed">Glassmorphic UI design and high-performance frontend engineering.</p>
            </div>
         </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class About {}
