import React, { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');

  useEffect(() => { api.get('/profile').then(r => { setProfile(r.data); setName(r.data.name || ''); }); }, []);

  async function save() {
    const res = await api.patch('/profile', { name });
    setProfile(res.data);
    setEditing(false);
  }

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-lg">
      <div className="card p-6">
        <h2 className="text-2xl font-semibold">Profile</h2>
        <p className="text-sm text-slate-300 mt-2">Email: {profile.email}</p>
        {!editing ? (
          <div className="mt-4">
            <p className="text-lg">{profile.name || '—'}</p>
            <button onClick={() => setEditing(true)} className="mt-4 px-3 py-2 rounded-md bg-primary">Edit</button>
          </div>
        ) : (
          <div className="mt-4 grid gap-2">
            <input value={name} onChange={e => setName(e.target.value)} className="bg-transparent border rounded-md p-2" />
            <div className="flex gap-2">
              <button onClick={save} className="px-3 py-2 rounded-md bg-primary">Save</button>
              <button onClick={() => setEditing(false)} className="px-3 py-2 rounded-md border">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
