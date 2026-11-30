import { ProjectGallery } from '../components/projects/ProjectGallery';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export function ProjectsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              Engineering Portfolio
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              All Projects &amp; Technical Systems
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Filter by engineering discipline or search across architectures, frameworks, and tools.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <ProjectGallery />
      </div>
    </div>
  );
}
