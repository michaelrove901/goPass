import { z } from 'zod';

const taskStatus = z.enum(['TODO', 'IN_PROGRESS', 'DONE']);
const taskPriority = z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']);

export const createTaskSchema = z.object({
  body: z.object({
    projectId: z.string().uuid(),
    title: z.string().min(3).max(140),
    description: z.string().min(5).max(1200),
    status: taskStatus,
    priority: taskPriority,
    dueDate: z.string().date().optional().or(z.literal('')),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

export const listTasksSchema = z.object({
  body: z.object({}).optional(),
  params: z.object({}).optional(),
  query: z.object({
    projectId: z.string().uuid().optional(),
    status: taskStatus.optional(),
    priority: taskPriority.optional(),
  }),
});

export const updateTaskStatusSchema = z.object({
  body: z.object({
    status: taskStatus,
  }),
  params: z.object({
    id: z.string().uuid(),
  }),
  query: z.object({}).optional(),
});

