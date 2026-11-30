import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, Github, Maximize2, X } from 'lucide-react';
import type { Project } from '../shared/types';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { ProjectMedia } from '../components/projects/ProjectMedia';
import { buttonClasses } from '../components/ui/Button';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/projects/${encodeURIComponent(slug)}`);
        const contentType = res.headers.get('content-type') || '';

        if (res.status === 404 && contentType.includes('application/json')) {
          if (!cancelled) {
            setProject(null);
            setError('Project not found.');
          }
          return;
        }

        if (!res.ok || !contentType.includes('application/json')) {
          const localMatch = PORTFOLIO_PROJECTS.find((p) => p.slug === slug) ?? null;
          if (!cancelled) {
            setProject(localMatch);
            if (!localMatch) setError('Project not found.');
          }
          return;
        }

        const data = (await res.json()) as { project: Project };
        if (!cancelled) {
          setProject(data.project);
        }
      } catch {
        const localMatch = PORTFOLIO_PROJECTS.find((p) => p.slug === slug) ?? null;
        if (!cancelled) {
          setProject(localMatch);
          if (!localMatch) setError('Project not found.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-8">
        <div className="h-4 w-32 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-10 w-2/3 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="aspect-[16/9] w-full animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono text-xs text-blue-600 dark:text-blue-400">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-zinc-950 dark:text-white">
          {error || 'Project not found'}
        </h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          The requested project page could not be located. Browse the full portfolio gallery below.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/projects" className={buttonClasses('primary', 'md')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Theme Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>
          <ThemeToggle />
        </div>

        {/* Header */}
        <header className="space-y-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-blue-600 dark:text-blue-400">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl text-balance">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('primary', 'md')}
              >
                <span>Visit Live Project</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('outline', 'md')}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source on GitHub</span>
              </a>
            )}
            <Link to="/contact" className={buttonClasses('outline', 'md')}>
              <span>Discuss This Project</span>
            </Link>
          </div>
        </header>

        {/* Project Visual Showcase */}
        <div className="mt-8">
          <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
            <ProjectMedia project={project} aspectClassName="aspect-[16/10]" />
            {project.image && (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open full-screen preview"
                className="absolute right-4 bottom-4 inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-950/80 px-3 text-xs font-medium text-white backdrop-blur-sm hover:bg-zinc-950 transition-colors cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Expand</span>
              </button>
            )}
          </div>
        </div>

        {/* Project Narrative & Highlights */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                Project Overview
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {project.overview}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                Key Engineering Highlights
              </h2>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-4 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Role</p>
                <p className="mt-1 text-sm font-medium text-zinc-950 dark:text-white">
                  {project.role}
                </p>
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Category</p>
                <p className="mt-1 text-sm font-medium text-zinc-950 dark:text-white">
                  {project.category}
                </p>
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Technologies Used
                </p>
                <ul className="mt-2 space-y-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && project.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close preview"
            className="fixed top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={project.image}
            alt={`${project.title} full preview`}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-5xl rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
