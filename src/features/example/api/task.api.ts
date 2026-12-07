import { env } from '@/config/env';
import { taskItemSchema } from '@/features/example/schemas/task.schema';
import { getSeedTasks } from '@/features/example/services/task.service';
import type { TaskItem } from '@/features/example/types/task.types';

export interface ApiHealthResult {
  endpoint: string;
  reachable: boolean;
  statusLabel: string;
}

/**
 * Fetches initial tasks from the configured API or falls back to local seed data
 * when running standalone without a backend server.
 */
export async function fetchTasksWithFallback(): Promise<{
  tasks: TaskItem[];
  source: 'api' | 'local';
}> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 1200);

  try {
    const response = await fetch(`${env.VITE_API_BASE_URL}/tasks`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      return { tasks: getSeedTasks(), source: 'local' };
    }

    const payload: unknown = await response.json();
    const parsed = taskItemSchema.array().safeParse(payload);
    if (!parsed.success) {
      return { tasks: getSeedTasks(), source: 'local' };
    }

    return { tasks: parsed.data, source: 'api' };
  } catch {
    return { tasks: getSeedTasks(), source: 'local' };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function getApiEndpointInfo(): ApiHealthResult {
  return {
    endpoint: env.VITE_API_BASE_URL,
    reachable: false,
    statusLabel: 'Local seed fallback active',
  };
}
