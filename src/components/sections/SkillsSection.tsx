import {
  BarChart3,
  Brain,
  Cloud,
  Code,
  Cpu,
  Database,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolio';

const CATEGORY_ICONS = [
  Code,
  Brain,
  Sparkles,
  Server,
  Database,
  BarChart3,
  Wrench,
  Cloud,
  Cpu,
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-900/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            Technical Skills
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
            Core Engineering Stack &amp; Capabilities
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Languages, machine learning frameworks, backend systems, and embedded hardware ecosystems used across my projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <div
                key={category.name}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-6"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {category.name}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {category.items.join(', ')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
