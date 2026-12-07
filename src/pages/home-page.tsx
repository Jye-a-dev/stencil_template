import { Component, Host, Listen, State, h } from '@stencil/core';
import { Layers, Server, ShieldCheck, Sparkles } from 'lucide-static';
import { UiBadge } from '@/components/ui/ui-badge';
import { UiIcon } from '@/components/ui/ui-icon';
import { env } from '@/config/env';
import type { TaskItem } from '@/features/example/types/task.types';

@Component({
  tag: 'home-page',
  shadow: false,
})
export class HomePage {
  @State() private lastCreatedTitle: string | null = null;

  @Listen('taskCreated')
  protected handleTaskCreated(event: CustomEvent<TaskItem>): void {
    this.lastCreatedTitle = event.detail.title;
  }

  render() {
    return (
      <Host class="block min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
        <main class="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-12 sm:px-6 lg:px-8">
          <header class="flex flex-col gap-4">
            <div class="flex flex-wrap items-center gap-2">
              <UiBadge tone="sky">
                <UiIcon svg={Sparkles} class="size-3.5" />
                Stencil v4 + Tailwind v4
              </UiBadge>
              <UiBadge tone="emerald">
                <UiIcon svg={ShieldCheck} class="size-3.5" />
                TypeScript Strict + Zod
              </UiBadge>
            </div>

            <h1 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Stencil Client Template
            </h1>
            <p class="max-w-2xl text-base text-slate-400">
              Clean feature-hybrid architecture built for scalable Web Component applications with
              strict typing, Zod runtime env validation, and zero-config Tailwind CSS v4.
            </p>

            <div class="grid gap-3 pt-2 sm:grid-cols-2">
              <div class="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                <UiIcon svg={Layers} class="size-5 text-sky-400" />
                <div class="min-w-0">
                  <p class="text-xs font-medium text-slate-400">App URL</p>
                  <p class="truncate text-sm font-semibold text-slate-100">{env.VITE_APP_URL}</p>
                </div>
              </div>
              <div class="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
                <UiIcon svg={Server} class="size-5 text-emerald-400" />
                <div class="min-w-0">
                  <p class="text-xs font-medium text-slate-400">API Base URL</p>
                  <p class="truncate text-sm font-semibold text-slate-100">
                    {env.VITE_API_BASE_URL}
                  </p>
                </div>
              </div>
            </div>
          </header>

          {this.lastCreatedTitle !== null && (
            <div class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-200">
              Last emitted <code class="font-mono text-emerald-300">taskCreated</code> event:{' '}
              <strong class="font-semibold">{this.lastCreatedTitle}</strong>
            </div>
          )}

          <example-task-panel initialFilter="all" />
        </main>
      </Host>
    );
  }
}
