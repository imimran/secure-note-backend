import { Router } from 'express';
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUsersByInterests,
  getUserPostsAggregation
} from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import { Role } from '../constants/roles';
import { validate } from '../middlewares/validate.middleware';
import { updateUserSchema, userIdParamSchema } from '../schemas/user.schema';

const router = Router();

router.use(authenticate);

// Aggregation Scenarios
router.get('/interests', authorize([Role.ADMIN]), getUsersByInterests);
router.get('/:id/posts-aggregate', validate(userIdParamSchema), getUserPostsAggregation);

// Admin-only User Management
router.get('/', authorize([Role.ADMIN]), getUsers);
router.get('/:id', authorize([Role.ADMIN]), validate(userIdParamSchema), getUserById);
router.put('/:id', authorize([Role.ADMIN]), validate(updateUserSchema), updateUser);
router.delete('/:id', authorize([Role.ADMIN]), validate(userIdParamSchema), deleteUser);

export default router;