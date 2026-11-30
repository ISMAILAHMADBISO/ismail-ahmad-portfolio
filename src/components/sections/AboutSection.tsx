import { BrainCircuit, Code2, Cpu, Database, LineChart, Rocket } from 'lucide-react';
import { FOCUS_AREAS, PROFILE_META } from '../../data/portfolio';

const FOCUS_ICONS = [BrainCircuit, Code2, Database, LineChart, Cpu, Rocket];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-zinc-200 dark:border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                About Me
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
                Engineering Intelligent Software &amp; Practical Systems
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PROFILE_META.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FOCUS_AREAS.map((area, idx) => {
                const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
                return (
                  <div
                    key={area.title}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/50 p-5 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-semibold text-zinc-950 dark:text-white">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
