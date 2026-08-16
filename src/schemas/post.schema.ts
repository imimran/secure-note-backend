import { z } from 'zod';

export const createPostSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    body: z.string().min(1)
  })
});