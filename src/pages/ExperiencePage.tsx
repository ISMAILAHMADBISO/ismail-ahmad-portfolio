import { ExperienceSection } from '../components/sections/ExperienceSection';
import { AchievementsSection } from '../components/sections/AchievementsSection';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export function ExperiencePage() {
  return (
    <div>
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-900/20 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-mono text-xs text-blue-600 dark:text-blue-400">Background</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Experience, Education &amp; Recognition
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <ExperienceSection />
      <AchievementsSection />
    </div>
  );
}
