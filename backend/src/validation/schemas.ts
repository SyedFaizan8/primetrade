import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.email(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const postSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  published: z.boolean().optional(),
});

export const profileUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.email().optional(),
});
