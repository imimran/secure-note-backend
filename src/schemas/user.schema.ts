import { z } from 'zod';
import { Role } from '../constants/roles';

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().length(24)
  }),
  body: z.object({
    username: z.string().min(3).optional(),
    role: z.nativeEnum(Role).optional(),
    interests: z.array(z.string()).optional()
  })
});

export const userIdParamSchema = z.object({
  params: z.object({
    id: z.string().length(24)
  })
});