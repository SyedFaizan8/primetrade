import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({ title: z.string().min(1), content: z.string().min(1), published: z.boolean().optional() });

export default function PostForm({ onSubmit, defaultValues }: any) {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-4">
      <div className="grid grid-cols-1 gap-3">
        <input {...register('title')} placeholder="Title" className="bg-transparent border rounded-md p-2" />
        {errors.title && <div className="text-red-400 text-sm">{errors.title.message as string}</div>}
        <textarea {...register('content')} placeholder="Content" className="bg-transparent border rounded-md p-2 h-28" />
        {errors.content && <div className="text-red-400 text-sm">{errors.content.message as string}</div>}
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register('published')} />
          <span className="text-sm">Published</span>
        </label>
        <div className="flex gap-2 justify-end">
          <button type="submit" className="px-4 py-2 rounded-md bg-primary">Save</button>
        </div>
      </div>
    </form>
  );
}
