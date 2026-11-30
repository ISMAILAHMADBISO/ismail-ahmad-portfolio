import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { Project } from '../../shared/types';
import { ProjectMedia } from './ProjectMedia';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-zinc-700">
      <Link
        to={`/projects/${project.slug}`}
        className="block overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        <ProjectMedia project={project} />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:underline"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="mt-5 space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800/70">
          <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
            {project.technologies.join(', ')}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 px-3.5 text-xs font-medium text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>View Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
