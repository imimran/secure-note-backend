import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import noteRoutes from './note.routes';
import postRoutes from './post.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/notes', noteRoutes);
router.use('/posts', postRoutes);

export default router;