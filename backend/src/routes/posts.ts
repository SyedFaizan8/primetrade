import { Router } from 'express';
import prisma from '../lib/prisma.js'
import { authMiddleware, AuthRequest } from '../middleware/auth.js';
import { postSchema } from '../validation/schemas.js';

const router = Router();

// list posts with search & filter
router.get('/', async (req, res) => {
  const q = String(req.query.search || '');
  const published = req.query.published === undefined ? undefined : req.query.published === 'true';
  const where: any = {};
  if (q) where.OR = [{ title: { contains: q, mode: 'insensitive' } }, { content: { contains: q, mode: 'insensitive' } }];
  if (published !== undefined) where.published = published;
  const posts = await prisma.post.findMany({ where, include: { author: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'desc' } });
  res.json(posts);
});

router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const data = postSchema.parse(req.body);
    const post = await prisma.post.create({ data: { ...data, authorId: req.userId } });
    res.json(post);
  } catch (err: any) {
    return res.status(400).json({ error: err?.errors || 'Invalid data' });
  }
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const post = await prisma.post.findUnique({ where: { id }, include: { author: true } });
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

router.patch('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const id = Number(req.params.id);
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    if (post.authorId !== req.userId) return res.status(403).json({ error: 'Not allowed' });
    const data = postSchema.partial().parse(req.body);
    const updated = await prisma.post.update({ where: { id }, data });
    res.json(updated);
  } catch (err: any) {
    return res.status(400).json({ error: err?.errors || 'Invalid data' });
  }
});

router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return res.status(404).json({ error: 'Post not found' });
  if (post.authorId !== req.userId) return res.status(403).json({ error: 'Not allowed' });
  await prisma.post.delete({ where: { id } });
  res.json({ ok: true });
});

export default router;
