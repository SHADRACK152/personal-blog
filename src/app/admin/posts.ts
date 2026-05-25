import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { collection, query, getDocs, addDoc, updateDoc, deleteDoc, doc, orderBy, serverTimestamp } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../services/firebase';

@Component({
  selector: 'app-admin-posts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-12">
      <header class="flex justify-between items-end">
        <div>
          <h1 class="text-4xl font-display font-bold">Content Engine</h1>
          <p class="text-on-surface-variant">Manage your technical deep dives.</p>
        </div>
        <button 
          (click)="showForm.set(true); editingPost.set(null); postForm.reset({status: 'draft', category: 'General'})"
          class="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:glow-cobalt transition-all"
        >
          <span class="material-symbols-outlined">add</span>
          New Release
        </button>
      </header>

      @if (showForm()) {
        <section class="glass-card p-10 rounded-3xl border border-primary/20 animate-in fade-in slide-in-from-top-4">
          <div class="flex justify-between items-center mb-8">
            <h2 class="text-2xl font-display font-bold">{{editingPost() ? 'Update' : 'Initialize'}} Post</h2>
            <button (click)="showForm.set(false)" class="text-on-surface-variant hover:text-white">
               <span class="material-symbols-outlined">close</span>
            </button>
          </div>

          <form [formGroup]="postForm" (submit)="savePost()" class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Title</label>
                <input formControlName="title" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Slug</label>
                <input formControlName="slug" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
              <div class="grid grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Category</label>
                  <select formControlName="category" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
                    <option>Frontend</option>
                    <option>Systems</option>
                    <option>Architecture</option>
                    <option>Design</option>
                    <option>General</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Status</label>
                  <select formControlName="status" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Cover Image URL</label>
                <input formControlName="coverImage" type="text" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none">
              </div>
            </div>

            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Summary</label>
                <textarea formControlName="summary" rows="3" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none resize-none"></textarea>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Content (Markdown/HTML)</label>
                <textarea formControlName="content" rows="10" class="w-full bg-surface-container border border-white/10 rounded-xl px-5 py-3 text-on-surface focus:border-primary outline-none"></textarea>
              </div>
            </div>

            <div class="md:col-span-2 pt-6 flex gap-4">
              <button [disabled]="loading() || postForm.invalid" class="bg-primary text-on-primary px-12 py-4 rounded-xl font-bold flex items-center gap-3 disabled:opacity-50">
                @if (loading()) { <span class="animate-spin material-symbols-outlined">sync</span> }
                {{editingPost() ? 'Rewrite Core' : 'Deploy Post'}}
              </button>
              <button type="button" (click)="showForm.set(false)" class="px-12 py-4 rounded-xl border border-white/10 font-bold hover:bg-white/5 transition-all">Cancel</button>
            </div>
          </form> 
        </section>
      }

      <section class="glass-card rounded-3xl overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-white/2 text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">
            <tr>
              <th class="px-8 py-6">Post</th>
              <th class="px-8 py-6">Category</th>
              <th class="px-8 py-6">Status</th>
              <th class="px-8 py-6">Created</th>
              <th class="px-8 py-6 text-right">Ops</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/5">
            @for (post of posts(); track post.id) {
              <tr class="hover:bg-white/5 transition-colors group">
                <td class="px-8 py-6">
                  <div>
                    <p class="font-bold text-sm">{{post.title}}</p>
                    <p class="text-[10px] font-mono text-on-surface-variant truncate max-w-xs">{{post.slug}}</p>
                  </div>
                </td>
                <td class="px-8 py-6">
                  <span class="px-2 py-1 bg-white/5 rounded text-[10px] font-bold uppercase tracking-widest">{{post.category}}</span>
                </td>
                <td class="px-8 py-6">
                  <span [class]="post.status === 'published' ? 'text-secondary-fixed' : 'text-on-surface-variant opacity-50'" class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest">
                    <span class="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {{post.status}}
                  </span>
                </td>
                <td class="px-8 py-6 text-[10px] font-mono text-on-surface-variant">
                   {{post.createdAt?.toDate() | date:'shortDate'}}
                </td>
                <td class="px-8 py-6 text-right">
                  <div class="flex justify-end gap-2">
                    <button (click)="editPost(post)" class="p-2 hover:text-primary transition-colors"><span class="material-symbols-outlined text-lg">edit</span></button>
                    <button (click)="deletePost(post.id)" class="p-2 hover:text-error transition-colors"><span class="material-symbols-outlined text-lg">delete</span></button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="5" class="px-8 py-24 text-center text-on-surface-variant italic">Zero records located. System awaiting input.</td>
              </tr>
            }
          </tbody>
        </table>
      </section>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminPosts {
  fb = inject(FormBuilder);
  posts = signal<any[]>([]);
  showForm = signal(false);
  loading = signal(false);
  editingPost = signal<string | null>(null);

  postForm = this.fb.group({
    title: ['', [Validators.required]],
    slug: ['', [Validators.required]],
    content: ['', [Validators.required]],
    summary: [''],
    coverImage: [''],
    category: ['General'],
    status: ['draft']
  });

  async ngOnInit() {
    this.loadPosts();
  }

  async loadPosts() {
    try {
      const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      this.posts.set(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      handleFirestoreError(e, OperationType.LIST, 'posts');
    }
  }

  editPost(post: any) {
    this.editingPost.set(post.id);
    this.postForm.patchValue({
      title: post.title,
      slug: post.slug,
      content: post.content,
      summary: post.summary,
      coverImage: post.coverImage,
      category: post.category,
      status: post.status
    });
    this.showForm.set(true);
  }

  async savePost() {
    if (this.postForm.invalid) return;
    this.loading.set(true);
    const data = {
      ...this.postForm.value,
      authorUid: auth.currentUser?.uid,
      updatedAt: serverTimestamp(),
      createdAt: this.editingPost() ? undefined : serverTimestamp()
    };

    // Remove undefined for update
    if (this.editingPost()) delete (data as any).createdAt;

    try {
      if (this.editingPost()) {
        await updateDoc(doc(db, 'posts', this.editingPost()!), data as any);
      } else {
        await addDoc(collection(db, 'posts'), { ...data, createdAt: serverTimestamp() } as any);
      }
      this.showForm.set(false);
      this.loadPosts();
    } catch (e) {
      handleFirestoreError(e, this.editingPost() ? OperationType.UPDATE : OperationType.CREATE, 'posts');
    } finally {
      this.loading.set(false);
    }
  }

  async deletePost(id: string) {
    if (!confirm('Execute deletion protocol for this entry?')) return;
    try {
      await deleteDoc(doc(db, 'posts', id));
      this.loadPosts();
    } catch (e) {
      handleFirestoreError(e, OperationType.DELETE, `posts/${id}`);
    }
  }
}
