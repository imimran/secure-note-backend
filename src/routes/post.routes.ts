import { Router } from 'express';
import { createPost, getPosts } from '../controllers/post.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createPostSchema } from '../schemas/post.schema';

const router = Router();

router.get('/', getPosts);
router.post('/', authenticate, validate(createPostSchema), createPost);

export default router;