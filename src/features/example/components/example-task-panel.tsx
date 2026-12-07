import { Component, Event, EventEmitter, Host, Listen, Prop, State, Watch, h } from '@stencil/core';
import { Check, Info, Plus, RefreshCw, Trash } from 'lucide-static';
import { UiBadge, type BadgeTone } from '@/components/ui/ui-badge';
import { UiIcon } from '@/components/ui/ui-icon';
import { fetchTasksWithFallback } from '@/features/example/api/task.api';
import {
  filterTasks,
  getSeedTasks,
  validateAndBuildTask,
} from '@/features/example/services/task.service';
import type { TaskFilter, TaskItem, TaskPriority } from '@/features/example/types/task.types';
import { cn } from '@/utils/cn';

const PRIORITY_BADGE_TONE: Record<TaskPriority, BadgeTone> = {
  low: 'neutral',
  medium: 'sky',
  high: 'amber',
};

@Component({
  tag: 'example-task-panel',
  shadow: false,
})
export class ExampleTaskPanel {
  /** Initial task filter passed from parent page. */
  @Prop() readonly initialFilter: TaskFilter = 'all';

  @State() private tasks: TaskItem[] = [];
  @State() private activeFilter: TaskFilter = 'all';
  @State() private titleInput: string = '';
  @State() private priority: TaskPriority = 'medium';
  @State() private errorMessage: string | null = null;
  @State() private dataSource: 'api' | 'local' = 'local';
  @State() private isLoading: boolean = false;

  /** Emitted when a validated task is added by the user. */
  @Event() taskCreated!: EventEmitter<TaskItem>;

  @Watch('initialFilter')
  protected handleInitialFilterChange(nextFilter: TaskFilter): void {
    this.activeFilter = nextFilter;
  }

  @Listen('keydown', { target: 'window' })
  protected handleWindowKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.errorMessage !== null) {
      this.errorMessage = null;
    }
  }

  async componentWillLoad(): Promise<void> {
    this.activeFilter = this.initialFilter;
    await this.loadInitialTasks();
  }

  private async loadInitialTasks(): Promise<void> {
    this.isLoading = true;
    const result = await fetchTasksWithFallback();
    this.tasks = result.tasks;
    this.dataSource = result.source;
    this.isLoading = false;
  }

  private handleTitleInput = (event: Event): void => {
    const target = event.target as HTMLInputElement;
    this.titleInput = target.value;
    if (this.errorMessage !== null) {
      this.errorMessage = null;
    }
  };

  private handlePriorityChange = (event: Event): void => {
    const target = event.target as HTMLSelectElement;
    this.priority = target.value as TaskPriority;
  };

  private handleSubmit = (event: Event): void => {
    event.preventDefault();
    const result = validateAndBuildTask({
      title: this.titleInput,
      priority: this.priority,
    });

    if (!result.ok) {
      this.errorMessage = result.error;
      return;
    }

    this.tasks = [result.data, ...this.tasks];
    this.titleInput = '';
    this.errorMessage = null;
    this.taskCreated.emit(result.data);
  };

  private toggleTask(taskId: string): void {
    this.tasks = this.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task,
    );
  }

  private removeTask(taskId: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  private handleResetDemo = (): void => {
    this.tasks = getSeedTasks();
    this.activeFilter = 'all';
    this.errorMessage = null;
  };

  render() {
    const visibleTasks = filterTasks(this.tasks, this.activeFilter);
    const completedCount = this.tasks.filter((task) => task.completed).length;

    return (
      <Host class="block">
        <section class="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/50 backdrop-blur">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 class="text-lg font-semibold text-white">Interactive Zod Task Panel</h2>
              <p class="text-sm text-slate-400">
                Validated with <code class="text-sky-300">zod</code>, styled with Tailwind v4,
                powered by Stencil v4 decorators.
              </p>
            </div>
            <div class="flex items-center gap-2">
              <UiBadge tone={this.dataSource === 'api' ? 'emerald' : 'sky'}>
                {this.dataSource === 'api' ? 'API Connected' : 'Local Seed Mode'}
              </UiBadge>
              <button
                type="button"
                onClick={this.handleResetDemo}
                class="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-700"
              >
                <UiIcon svg={RefreshCw} class="size-3.5" />
                Reset
              </button>
            </div>
          </div>

          <form onSubmit={this.handleSubmit} class="mt-5 flex flex-col gap-3 sm:flex-row">
            <div class="flex-1">
              <label htmlFor="task-title-input" class="sr-only">
                Task title
              </label>
              <input
                id="task-title-input"
                type="text"
                value={this.titleInput}
                onInput={this.handleTitleInput}
                placeholder="Add a task (min 3 characters)..."
                class={cn(
                  'w-full rounded-xl border bg-slate-950/80 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:outline-none',
                  this.errorMessage !== null
                    ? 'border-rose-500/70 focus:ring-rose-500/30'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500/30',
                )}
              />
            </div>

            <select
              aria-label="Task priority"
              onChange={this.handlePriorityChange}
              class="rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2.5 text-sm text-slate-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30 focus:outline-none"
            >
              <option value="low" selected={this.priority === 'low'}>
                Low
              </option>
              <option value="medium" selected={this.priority === 'medium'}>
                Medium
              </option>
              <option value="high" selected={this.priority === 'high'}>
                High
              </option>
            </select>

            <button
              type="submit"
              class="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 active:scale-[0.99]"
            >
              <UiIcon svg={Plus} class="size-4" />
              Add Task
            </button>
          </form>

          {this.errorMessage !== null && (
            <div
              role="alert"
              class="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200"
            >
              <UiIcon svg={Info} class="size-4 text-rose-400" />
              <span>{this.errorMessage}</span>
            </div>
          )}

          <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div class="inline-flex rounded-xl border border-slate-800 bg-slate-950/70 p-1">
              {(['all', 'active', 'done'] as TaskFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    this.activeFilter = filter;
                  }}
                  class={cn(
                    'rounded-lg px-3 py-1 text-xs font-medium capitalize transition',
                    this.activeFilter === filter
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200',
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            <span class="text-xs text-slate-400">
              {completedCount}/{this.tasks.length} completed
            </span>
          </div>

          {this.isLoading ? (
            <p class="mt-6 text-center text-sm text-slate-400">Loading tasks...</p>
          ) : visibleTasks.length === 0 ? (
            <p class="mt-6 rounded-xl border border-dashed border-slate-800 py-8 text-center text-sm text-slate-500">
              No tasks match the "{this.activeFilter}" filter.
            </p>
          ) : (
            <ul class="mt-4 space-y-2.5">
              {visibleTasks.map((task) => (
                <li
                  key={task.id}
                  class="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 transition hover:border-slate-700"
                >
                  <div class="flex min-w-0 items-center gap-3">
                    <button
                      type="button"
                      aria-label={`Toggle ${task.title}`}
                      onClick={() => this.toggleTask(task.id)}
                      class={cn(
                        'flex size-5 shrink-0 items-center justify-center rounded-md border transition',
                        task.completed
                          ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                          : 'border-slate-700 bg-slate-900 text-transparent hover:border-slate-500',
                      )}
                    >
                      <UiIcon svg={Check} class="size-3.5" />
                    </button>

                    <span
                      class={cn(
                        'truncate text-sm',
                        task.completed ? 'text-slate-500 line-through' : 'text-slate-100',
                      )}
                    >
                      {task.title}
                    </span>
                  </div>

                  <div class="flex shrink-0 items-center gap-2">
                    <UiBadge tone={PRIORITY_BADGE_TONE[task.priority]}>{task.priority}</UiBadge>
                    <button
                      type="button"
                      aria-label={`Remove ${task.title}`}
                      onClick={() => this.removeTask(task.id)}
                      class="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-500/10 hover:text-rose-400"
                    >
                      <UiIcon svg={Trash} class="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Host>
    );
  }
}
