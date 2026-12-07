import { z } from 'zod';

export const taskPrioritySchema = z.enum(['low', 'medium', 'high']);

export const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Task title must be at least 3 characters.')
    .max(80, 'Task title must be at most 80 characters.'),
  priority: taskPrioritySchema,
});

export const taskItemSchema = createTaskSchema.extend({
  id: z.string().min(1),
  completed: z.boolean(),
  createdAt: z.string().min(1),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
