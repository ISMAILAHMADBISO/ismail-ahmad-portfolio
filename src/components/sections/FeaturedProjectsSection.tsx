import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProjectGallery } from '../projects/ProjectGallery';

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-zinc-200 dark:border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              Featured Projects
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
              Selected Software, AI &amp; IoT Engineering Work
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Real-world systems spanning smart agriculture, NLP recruitment workflows, sustainability, GPS safety, healthcare, and data analytics.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open full gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ProjectGallery />
      </div>
    </section>
  );
}
