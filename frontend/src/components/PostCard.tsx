import React from 'react';

export default function PostCard({ post, onEdit, onDelete, isOwner }: any) {
  return (
    <div className="card mb-4 p-4 bg-gradient-to-r from-slate-800/50 to-slate-800/30">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold">{post.title}</h3>
          <p className="text-sm text-slate-300 mt-1">by {post.author?.name || post.author?.email} • {new Date(post.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex gap-2">
          {isOwner && (
            <>
              <button onClick={() => onEdit(post)} className="px-3 py-1 rounded-md border border-white/8">Edit</button>
              <button onClick={() => onDelete(post.id)} className="px-3 py-1 rounded-md bg-red-600/80">Delete</button>
            </>
          )}
        </div>
      </div>
      <p className="mt-3 text-slate-200/90 whitespace-pre-line">{post.content}</p>
      <div className="mt-3 text-sm text-slate-400">{post.published ? 'Published' : 'Draft'}</div>
    </div>
  );
}
