import { ChangeDetectionStrategy, Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { collection, query, getDocs, deleteDoc, updateDoc, doc, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../services/firebase';

@Component({
  selector: 'app-admin-inquiries',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-12">
      <header>
        <h1 class="text-4xl font-display font-bold">Inquiry Pipeline</h1>
        <p class="text-on-surface-variant">Manage incoming signals and orders.</p>
      </header>

      <section class="glass-card rounded-3xl overflow-hidden border border-white/5">
        <div class="p-6 border-b border-white/5 flex gap-4 bg-white/2">
           <button class="text-xs font-bold uppercase tracking-widest text-primary border-b-2 border-primary pb-1">All Activity</button>
           <button class="text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-white pb-1">New Leads</button>
        </div>

        <div class="divide-y divide-white/5">
          @for (item of inquiries(); track item.id) {
            <div [class.bg-primary/2]="item.status === 'new'" class="p-8 hover:bg-white/5 transition-all flex flex-col md:flex-row gap-8 items-start">
               <div class="md:w-64 space-y-2 shrink-0">
                  <div class="flex items-center gap-2">
                     <span [class]="getStatusClass(item.status)" class="w-2 h-2 rounded-full"></span>
                     <p class="font-bold text-sm leading-none">{{item.name}}</p>
                  </div>
                  <p class="text-xs text-on-surface-variant font-mono">{{item.email}}</p>
                  <p class="text-[10px] text-on-surface-variant opacity-50 uppercase tracking-widest font-bold">{{item.createdAt?.toDate() | date:'medium'}}</p>
               </div>

               <div class="flex-grow space-y-4">
                  <h4 class="font-display font-bold text-lg text-primary">{{item.subject}}</h4>
                  <p class="text-on-surface-variant text-sm leading-relaxed max-w-3xl">{{item.message}}</p>
               </div>

               <div class="shrink-0 flex gap-2">
                  @if (item.status === 'new') {
                    <button (click)="markRead(item.id)" class="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-primary/20 hover:border-primary/30 transition-all" title="Mark as Read">
                       <span class="material-symbols-outlined text-sm">visibility</span>
                    </button>
                  }
                  <button (click)="deleteInquiry(item.id)" class="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-error/20 hover:border-error/30 transition-all text-error" title="Discard">
                     <span class="material-symbols-outlined text-sm">delete</span>
                  </button>
               </div>
            </div>
          } @empty {
            <div class="p-24 text-center text-on-surface-variant italic font-mono uppercase text-xs tracking-widest opacity-30">Archive empty. No signals detected.</div>
          }
        </div>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminInquiries implements OnInit {
  inquiries = signal<any[]>([]);

  async ngOnInit() {
    this.loadInquiries();
  }

  async loadInquiries() {
    try {
      const q = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      this.inquiries.set(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'inquiries');
    }
  }

  async markRead(id: string) {
    try {
      await updateDoc(doc(db, 'inquiries', id), { status: 'read' });
      this.loadInquiries();
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `inquiries/${id}`);
    }
  }

  async deleteInquiry(id: string) {
    if (!confirm('Purge this record?')) return;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      this.loadInquiries();
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `inquiries/${id}`);
    }
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'new': return 'bg-primary animate-pulse shadow-[0_0_8px_rgba(30,111,255,0.6)]';
      case 'read': return 'bg-secondary-fixed opacity-50';
      case 'archived': return 'bg-white opacity-20';
      default: return 'bg-white';
    }
  }
}
