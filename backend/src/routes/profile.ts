import { Router } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';
import prisma from '../lib/prisma.js'
import { profileUpdateSchema } from '../validation/schemas.js';

const router = Router();

router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, email: user.email, name: user.name });
});

router.patch('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const data = profileUpdateSchema.parse(req.body);
    const updated = await prisma.user.update({ where: { id: req.userId }, data });
    res.json({ id: updated.id, email: updated.email, name: updated.name });
  } catch (err: any) {
    return res.status(400).json({ error: err?.errors || 'Invalid data' });
  }
});

export default router;
