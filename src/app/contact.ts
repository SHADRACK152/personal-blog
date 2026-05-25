import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './services/firebase';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <main class="relative pt-32 pb-48 overflow-hidden min-h-screen">
      <!-- Circuit BG Decor -->
      <div class="absolute inset-0 opacity-10 pointer-events-none" style="background-image: radial-gradient(#1e6fff 1px, transparent 1px); background-size: 40px 40px;"></div>
      <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div class="relative max-w-7xl mx-auto px-4 md:px-8 space-y-24">
         <header class="max-w-3xl space-y-6">
            <div class="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed/5 border border-secondary-fixed/20 rounded-full">
               <span class="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></span>
               <span class="text-[10px] font-bold text-secondary-fixed uppercase tracking-widest">Available for new projects</span>
            </div>
            <h1 class="text-5xl md:text-7xl font-display font-bold tracking-tighter leading-none">
               Let's build the <span class="text-primary italic">future</span> of technical storytelling.
            </h1>
            <p class="text-lg text-on-surface-variant max-w-2xl">
               Have a project in mind or just want to chat about the latest in developer experience? Drop a message or book a direct strategy call.
            </p>
         </header>

         <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <!-- Form -->
            <div class="lg:col-span-7">
               <div class="glass-card p-12 rounded-3xl shadow-2xl space-y-12">
                  <h2 class="text-3xl font-display font-bold">Send a Message</h2>
                  
                  @if (submitted()) {
                    <div class="p-8 bg-primary/10 border border-primary/20 rounded-2xl text-center space-y-4 animate-in zoom-in duration-500">
                       <span class="material-symbols-outlined text-primary text-5xl">check_circle</span>
                       <h3 class="text-2xl font-display font-bold">Signal Dispatched</h3>
                       <p class="text-on-surface-variant">Your transmission has been logged. I'll revert as soon as the processor is clear.</p>
                       <button (click)="submitted.set(false)" class="text-primary font-bold uppercase tracking-widest text-xs hover:underline pt-4">Send another</button>
                    </div>
                  } @else {
                    <form [formGroup]="contactForm" class="space-y-8" (submit)="handleSubmit()">
                       <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div class="space-y-2">
                             <label for="name" class="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase ml-1">Name</label>
                             <input id="name" formControlName="name" type="text" placeholder="Alex Rivera" class="w-full bg-surface-container-low border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none transition-all">
                          </div>
                          <div class="space-y-2">
                             <label for="email" class="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase ml-1">Email</label>
                             <input id="email" formControlName="email" type="email" placeholder="alex@tech.co" class="w-full bg-surface-container-low border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none transition-all">
                          </div>
                       </div>
                       <div class="space-y-2">
                          <label for="subject" class="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase ml-1">Subject</label>
                          <select id="subject" formControlName="subject" class="w-full bg-surface-container-low border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none transition-all appearance-none">
                             <option>Collaboration Inquiry</option>
                             <option>Speaking Engagement</option>
                             <option>Technical Consulting</option>
                             <option>Custom Website Design Order</option>
                          </select>
                       </div>
                       <div class="space-y-2">
                          <label for="message" class="text-[10px] font-bold text-on-surface-variant tracking-widest uppercase ml-1">Message</label>
                          <textarea id="message" formControlName="message" placeholder="Tell me about your vision..." rows="5" class="w-full bg-surface-container-low border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none transition-all resize-none"></textarea>
                       </div>
                       
                       @if (error()) {
                         <p class="text-error text-xs font-bold">{{error()}}</p>
                       }

                       <button [disabled]="loading() || contactForm.invalid" class="w-full md:w-auto bg-primary text-on-primary font-bold px-12 py-4 rounded-xl flex items-center justify-center gap-3 hover:shadow-[0_0_20px_rgba(30,111,255,0.4)] transition-all group disabled:opacity-50">
                          @if (loading()) { <span class="animate-spin material-symbols-outlined">sync</span> }
                          Dispatch Message
                          <span class="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">send</span>
                       </button>
                    </form>
                  }
               </div>
            </div>

            <!-- Sidebar -->
            <div class="lg:col-span-5 space-y-12">
               <!-- Calendar -->
               <div class="glass-card p-10 rounded-3xl overflow-hidden relative group">
                  <div class="absolute -right-8 -top-8 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
                  <div class="flex items-center gap-6 mb-10">
                     <div class="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                        <span class="material-symbols-outlined text-3xl">calendar_today</span>
                     </div>
                     <div>
                        <h3 class="text-xl font-display font-bold leading-none mb-1">Book a Call</h3>
                        <p class="text-sm text-on-surface-variant">15-30 min discovery session</p>
                     </div>
                  </div>
                  
                  <div class="bg-surface-container-lowest border border-white/5 rounded-2xl p-6 mb-10 space-y-6">
                     <div class="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                        <span class="text-on-surface-variant">Next Available</span>
                        <span class="text-secondary-fixed">Tomorrow, 10:00 AM</span>
                     </div>
                     <div class="grid grid-cols-7 gap-2">
                        <div class="h-10 bg-white/5 rounded-md opacity-20"></div>
                        <div class="h-10 bg-white/5 rounded-md opacity-20"></div>
                        <div class="h-10 bg-primary/40 rounded-md ring-1 ring-primary shadow-[0_0_10px_rgba(30,111,255,0.3)]"></div>
                        <div class="h-10 bg-primary/20 rounded-md"></div>
                        <div class="h-10 bg-primary/20 rounded-md"></div>
                        <div class="h-10 bg-white/5 rounded-md opacity-20"></div>
                        <div class="h-10 bg-white/5 rounded-md opacity-20"></div>
                     </div>
                  </div>

                  <button class="w-full py-4 border border-white/10 hover:bg-white/5 text-on-surface rounded-xl font-bold transition-all flex items-center justify-center gap-3">
                     View Schedule
                     <span class="material-symbols-outlined text-lg">open_in_new</span>
                  </button>
               </div>

               <!-- Footprint -->
               <div class="glass-card p-10 rounded-3xl space-y-8">
                  <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant opacity-50">Digital Footprint</h3>
                  <div class="space-y-4">
                     <a href="#" class="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group">
                        <div class="flex items-center gap-5">
                           <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                              <span class="material-symbols-outlined">alternate_email</span>
                           </div>
                           <span class="font-bold text-sm">LinkedIn / trova-studio</span>
                        </div>
                        <span class="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">arrow_forward</span>
                     </a>
                     <a href="#" class="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-all group">
                        <div class="flex items-center gap-5">
                           <div class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-on-surface-variant group-hover:text-primary transition-colors">
                              <span class="material-symbols-outlined">terminal</span>
                           </div>
                           <span class="font-bold text-sm">GitHub / trova-dev</span>
                        </div>
                        <span class="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">arrow_forward</span>
                     </a>
                  </div>
               </div>

               <!-- Map View -->
               <div class="rounded-3xl overflow-hidden glass-card h-52 relative group cursor-crosshair">
                  <img src="https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&q=80&w=800" alt="San Fran" class="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-1000">
                  <div class="absolute inset-0 flex items-center justify-center">
                     <div class="px-6 py-3 bg-surface/90 backdrop-blur-md border border-white/10 rounded-2xl flex items-center gap-3 shadow-2xl">
                        <span class="material-symbols-outlined text-error" style="font-variation-settings: 'FILL' 1;">location_on</span>
                        <span class="text-xs font-mono font-bold tracking-widest">HQ: SAN FRANCISCO, CA</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </main>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Contact {
  fb = inject(FormBuilder);
  loading = signal(false);
  submitted = signal(false);
  error = signal<string | null>(null);

  contactForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['Collaboration Inquiry', [Validators.required]],
    message: ['', [Validators.required]]
  });

  async handleSubmit() {
    if (this.contactForm.invalid) return;
    
    this.loading.set(true);
    this.error.set(null);

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...this.contactForm.value,
        status: 'new',
        createdAt: serverTimestamp()
      });
      this.submitted.set(true);
      this.contactForm.reset({ subject: 'Collaboration Inquiry' });
    } catch (e) {
      this.error.set('Failed to send message. Please try again later.');
      handleFirestoreError(e, OperationType.CREATE, 'inquiries');
    } finally {
      this.loading.set(false);
    }
  }
}
