import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, orderBy, serverTimestamp, query } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../services/firebase';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-12">
      <header class="flex justify-between items-end">
        <div>
          <h1 class="text-4xl font-display font-bold">Artifact Registry</h1>
          <p class="text-on-surface-variant">Curate your portfolio projects.</p>
        </div>
        <button 
          (click)="showForm.set(true); editingProject.set(null); projectForm.reset({type: 'personal'})"
          class="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:glow-cobalt transition-all"
        >
          <span class="material-symbols-outlined">add</span>
          Add Artifact
        </button>
      </header>

      @if (showForm()) {
        <section class="glass-card p-10 rounded-3xl border border-secondary-fixed/20 animate-in fade-in slide-in-from-top-4">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-2xl font-display font-bold">{{editingProject() ? 'Refine' : 'Construct'}} Project</h2>
            <button (click)="showForm.set(false)" class="text-on-surface-variant hover:text-white">
               <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form [formGroup]="projectForm" (submit)="saveProject()" class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Project Title</label>
                <input formControlName="title" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Image URL</label>
                <input formControlName="imageUrl" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
              <div class="grid grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Type</label>
                  <select formControlName="type" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
                    <option value="personal">Personal</option>
                    <option value="client">Client</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Link (Optional)</label>
                  <input formControlName="link" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
                </div>
              </div>
            </div>

            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tags (Comma separated)</label>
                <input formControlName="tagsInput" type="text" placeholder="Rust, Next.js, gRPC" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Description</label>
                <textarea formControlName="description" rows="5" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none resize-none"></textarea>
              </div>
            </div>

            <div class="md:col-span-2 pt-6 flex gap-4">
              <button [disabled]="loading() || projectForm.invalid" class="bg-primary text-on-primary px-12 py-4 rounded-xl font-bold flex items-center gap-3 disabled:opacity-50">
                @if (loading()) { <span class="animate-spin material-symbols-outlined">sync</span> }
                {{editingProject() ? 'Apply Upgrade' : 'Commit Project'}}
              </button>
              <button type="button" (click)="showForm.set(false)" class="px-12 py-4 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-all">Cancel</button>
            </div>
          </form>
        </section>
      }

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        @for (project of projects(); track project.id) {
          <div class="glass-card rounded-3xl overflow-hidden group">
            <div class="aspect-video relative overflow-hidden">
               <img [src]="project.imageUrl" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" [alt]="project.title">
               <div class="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
               <div class="absolute top-4 right-4 flex gap-2">
                 <button (click)="editProject(project)" class="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-primary transition-colors hover:text-on-primary"><span class="material-symbols-outlined text-sm">edit</span></button>
                 <button (click)="deleteProject(project.id)" class="p-2 bg-white/10 backdrop-blur-md rounded-full hover:bg-error transition-colors hover:text-white"><span class="material-symbols-outlined text-sm">delete</span></button>
               </div>
            </div>
            <div class="p-8 space-y-4">
               <div class="flex justify-between items-start">
                  <h3 class="text-xl font-display font-bold">{{project.title}}</h3>
                  <span class="text-[8px] font-bold uppercase tracking-widest px-2 py-1 bg-primary/10 text-primary rounded">{{project.type}}</span>
               </div>
               <p class="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{{project.description}}</p>
               <div class="flex flex-wrap gap-1">
                 @for (tag of project.tags; track tag) {
                   <span class="text-[8px] font-mono text-on-surface-variant bg-white/5 px-2 py-0.5 rounded">{{tag}}</span>
                 }
               </div>
            </div>
          </div>
        } @empty {
          <div class="md:col-span-3 text-center py-24 glass-card rounded-3xl opacity-50 italic">Registry vacant. No artifacts found in archive.</div>
        }
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminProjects {
  fb = inject(FormBuilder);
  projects = signal<any[]>([]);
  showForm = signal(false);
  loading = signal(false);
  editingProject = signal<string | null>(null);

  projectForm = this.fb.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
    imageUrl: ['', [Validators.required]],
    tagsInput: [''],
    link: [''],
    type: ['personal', [Validators.required]]
  });

  async ngOnInit() {
    this.loadProjects();
  }

  async loadProjects() {
    try {
      const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      this.projects.set(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'projects');
    }
  }

  editProject(project: any) {
    this.editingProject.set(project.id);
    this.projectForm.patchValue({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl,
      tagsInput: project.tags?.join(', ') || '',
      link: project.link,
      type: project.type
    });
    this.showForm.set(true);
  }

  async saveProject() {
    if (this.projectForm.invalid) return;
    this.loading.set(true);

    const tags = this.projectForm.value.tagsInput
      ? this.projectForm.value.tagsInput.split(',').map(t => t.trim()).filter(t => !!t)
      : [];

    const data = {
      title: this.projectForm.value.title,
      description: this.projectForm.value.description,
      imageUrl: this.projectForm.value.imageUrl,
      link: this.projectForm.value.link,
      type: this.projectForm.value.type,
      tags: tags,
      createdAt: this.editingProject() ? undefined : serverTimestamp()
    };

    if (this.editingProject()) delete (data as any).createdAt;

    try {
      if (this.editingProject()) {
        await updateDoc(doc(db, 'projects', this.editingProject()!), data as any);
      } else {
        await addDoc(collection(db, 'projects'), { ...data, createdAt: serverTimestamp() } as any);
      }
      this.showForm.set(false);
      this.loadProjects();
    } catch (e) {
      handleFirestoreError(e, this.editingProject() ? OperationType.UPDATE : OperationType.CREATE, 'projects');
    } finally {
      this.loading.set(false);
    }
  }

  async deleteProject(id: string) {
    if (!confirm('Decommission this artifact?')) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
      this.loadProjects();
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `projects/${id}`);
    }
  }
}
