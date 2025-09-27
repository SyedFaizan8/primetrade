import React, { useEffect, useState } from 'react';
import api from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';

export default function Dashboard() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<any | null>(null);

  async function load() {
    const res = await api.get('/posts', { params: { search } });
    setPosts(res.data);
  }

  useEffect(() => { load(); }, [search]);

  async function handleCreate(data: any) {
    await api.post('/posts', data);
    setSearch('');
    load();
  }

  async function handleEdit(data: any) {
    await api.patch(`/posts/${editing.id}`, data);
    setEditing(null);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    load();
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-4">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts" className="flex-1 bg-transparent border rounded-md p-2" />
        </div>
        <div>
          {posts.length === 0 && <div className="text-slate-400">No posts yet</div>}
          {posts.map(p => (
            <PostCard key={p.id} post={p} isOwner={user?.id === p.authorId} onEdit={(post:any) => setEditing(post)} onDelete={handleDelete} />
          ))}
        </div>
      </div>
      <aside>
        <div className="sticky top-24">
          <div className="card p-4 mb-4">
            <h4 className="font-semibold">Create Post</h4>
            <PostForm onSubmit={editing ? handleEdit : handleCreate} defaultValues={editing || { title: '', content: '', published: false }} />
            {editing && <button onClick={() => setEditing(null)} className="mt-2 text-sm">Cancel edit</button>}
          </div>
          <div className="card p-4">
            <h4 className="font-semibold">Profile</h4>
            <p className="text-sm mt-2">{user?.name || user?.email}</p>
            <p className="text-xs text-slate-400 mt-1">ID: {user?.id}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
