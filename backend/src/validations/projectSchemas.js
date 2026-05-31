import { z } from 'zod';

export const createProjectSchema = z.object({
  body: z.object({
    name: z.string().min(3).max(120),
    description: z.string().min(10).max(1200),
    owner: z.string().min(3).max(120),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

