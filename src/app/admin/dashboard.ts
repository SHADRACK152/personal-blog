import { ChangeDetectionStrategy, Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { collection, query, limit, getDocs, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../services/firebase';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-12">
      <header>
        <h1 class="text-4xl font-display font-bold">System Overview</h1>
        <p class="text-on-surface-variant">Architecture status and key metrics.</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="glass-card p-8 rounded-3xl space-y-4">
          <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Published Posts</span>
          <p class="text-4xl font-display font-bold text-primary">{{stats().posts}}</p>
        </div>
        <div class="glass-card p-8 rounded-3xl space-y-4">
          <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Active Projects</span>
          <p class="text-4xl font-display font-bold text-secondary-fixed">{{stats().projects}}</p>
        </div>
        <div class="glass-card p-8 rounded-3xl space-y-4">
          <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">New Inquiries</span>
          <p class="text-4xl font-display font-bold text-tertiary">{{stats().inquiries}}</p>
        </div>
        <div class="glass-card p-8 rounded-3xl space-y-4">
          <span class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Uptime</span>
          <p class="text-4xl font-display font-bold text-on-surface">99.9%</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Recent Inquiries -->
        <section class="glass-card rounded-3xl overflow-hidden border border-white/5">
          <div class="p-6 border-b border-white/5 flex justify-between items-center bg-white/2">
            <h3 class="font-display font-bold">Recent Inquiries</h3>
            <span class="text-[10px] font-bold uppercase tracking-widest text-primary">Live Stream</span>
          </div>
          <div class="divide-y divide-white/5">
            @for (item of recentInquiries(); track item.id) {
              <div class="p-6 hover:bg-white/5 transition-colors cursor-pointer">
                <div class="flex justify-between items-start mb-2">
                  <p class="font-bold text-sm">{{item.name}}</p>
                  <span class="text-[10px] font-mono opacity-50">{{item.createdAt?.toDate() | date:'short'}}</span>
                </div>
                <p class="text-xs text-on-surface-variant line-clamp-1 italic">"{{item.message}}"</p>
              </div>
            } @empty {
              <div class="p-12 text-center text-on-surface-variant text-sm italic">No recent activity detected.</div>
            }
          </div>
        </section>

        <!-- Quick Actions -->
        <section class="space-y-6">
           <h3 class="font-display font-bold px-2">Quick Actions</h3>
           <div class="grid grid-cols-2 gap-4">
              <button class="bg-primary/10 hover:bg-primary/20 border border-primary/20 p-8 rounded-3xl text-left space-y-4 group transition-all">
                 <span class="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">add_circle</span>
                 <div>
                    <h4 class="font-bold text-sm">New Post</h4>
                    <p class="text-[10px] uppercase font-bold tracking-widest opacity-50">Publish Insight</p>
                 </div>
              </button>
              <button class="bg-secondary-fixed/10 hover:bg-secondary-fixed/20 border border-secondary-fixed/20 p-8 rounded-3xl text-left space-y-4 group transition-all">
                 <span class="material-symbols-outlined text-secondary-fixed text-3xl group-hover:scale-110 transition-transform">rocket_launch</span>
                 <div>
                    <h4 class="font-bold text-sm">New Project</h4>
                    <p class="text-[10px] uppercase font-bold tracking-widest opacity-50">Ship Artifact</p>
                 </div>
              </button>
           </div>
        </section>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboard implements OnInit {
  stats = signal({ posts: 0, projects: 0, inquiries: 0 });
  recentInquiries = signal<any[]>([]);

  async ngOnInit() {
    this.loadStats();
    this.loadRecentActivity();
  }

  private async loadStats() {
    try {
      // For a real dashboard, you'd use a counter or separate stats collection
      // Here we'll just fetch a few for demo purposes
      const posts = await getDocs(collection(db, 'posts'));
      const projects = await getDocs(collection(db, 'projects'));
      const inquiries = await getDocs(query(collection(db, 'inquiries'), limit(100)));
      
      this.stats.set({
        posts: posts.size,
        projects: projects.size,
        inquiries: inquiries.size
      });
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'multiple collections');
    }
  }

  private async loadRecentActivity() {
    try {
      const q = query(
        collection(db, 'inquiries'),
        orderBy('createdAt', 'desc'),
        limit(5)
      );
      const snapshot = await getDocs(q);
      this.recentInquiries.set(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'inquiries');
    }
  }
}
