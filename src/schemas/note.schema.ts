import { z } from 'zod';

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    content: z.string().min(1)
  })
});

export const updateNoteSchema = z.object({
  params: z.object({
    id: z.string().length(24)
  }),
  body: z.object({
    title: z.string().min(1).optional(),
    content: z.string().min(1).optional()
  })
});

export const noteIdParamSchema = z.object({
  params: z.object({
    id: z.string().length(24)
  })
});