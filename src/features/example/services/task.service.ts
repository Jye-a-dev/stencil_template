import { createTaskSchema } from '@/features/example/schemas/task.schema';
import type { CreateTaskPayload, TaskFilter, TaskItem } from '@/features/example/types/task.types';

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 'tsk-1',
    title: 'Validate runtime env variables with Zod schema',
    priority: 'high',
    completed: true,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'tsk-2',
    title: 'Build Tailwind v4 utility layer via @tailwindcss/cli',
    priority: 'medium',
    completed: false,
    createdAt: '2026-01-01T00:05:00.000Z',
  },
  {
    id: 'tsk-3',
    title: 'Wire Stencil v4 decorators and typed custom events',
    priority: 'low',
    completed: false,
    createdAt: '2026-01-01T00:10:00.000Z',
  },
];

export function getSeedTasks(): TaskItem[] {
  return INITIAL_TASKS.map((task) => ({ ...task }));
}

export function validateAndBuildTask(
  payload: CreateTaskPayload,
): { ok: true; data: TaskItem } | { ok: false; error: string } {
  const parsed = createTaskSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid task input.',
    };
  }

  return {
    ok: true,
    data: {
      id: `tsk-${Date.now()}`,
      title: parsed.data.title,
      priority: parsed.data.priority,
      completed: false,
      createdAt: new Date().toISOString(),
    },
  };
}

export function filterTasks(tasks: readonly TaskItem[], filter: TaskFilter): TaskItem[] {
  if (filter === 'active') {
    return tasks.filter((task) => !task.completed);
  }
  if (filter === 'done') {
    return tasks.filter((task) => task.completed);
  }
  return [...tasks];
}
