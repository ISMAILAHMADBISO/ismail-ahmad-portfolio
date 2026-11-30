import { useCallback, useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Project } from '../../shared/types';
import { filterProjectsLocally } from '../../data/projects';
import { ProjectCard } from './ProjectCard';
import { Button } from '../ui/Button';

const FILTER_CATEGORIES = ['All', 'AI & ML', 'Software & Web', 'Data Science', 'IoT & Hardware'] as const;

interface ProjectGalleryProps {
  limit?: number;
}

export function ProjectGallery({ limit }: ProjectGalleryProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 220);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') {
        params.set('category', selectedCategory);
      }
      if (debouncedQuery) {
        params.set('q', debouncedQuery);
      }

      const queryStr = params.toString();
      const response = await fetch(`/api/projects${queryStr ? `?${queryStr}` : ''}`);
      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('application/json')) {
        setProjects(
          filterProjectsLocally({
            category: selectedCategory,
            q: debouncedQuery,
          }),
        );
        return;
      }

      const data = (await response.json()) as { projects: Project[] };
      setProjects(data.projects);
    } catch {
      setProjects(
        filterProjectsLocally({
          category: selectedCategory,
          q: debouncedQuery,
        }),
      );
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, debouncedQuery]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setDebouncedQuery('');
  };

  return (
    <div className="space-y-8">
      {/* Interactive Filter Bar & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/80 p-1"
        >
          {FILTER_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] rounded-md px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects or technologies..."
            aria-label="Search projects"
            className="h-10 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 pl-9 pr-9 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: limit ?? 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50"
            >
              <div className="aspect-[4/3] w-full animate-pulse bg-zinc-200 dark:bg-zinc-800" />
              <div className="space-y-3 p-6">
                <div className="h-3 w-28 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                <div className="h-12 w-full animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/20 p-6 text-center">
          <p className="text-sm font-medium text-red-700 dark:text-red-300">{error}</p>
          <Button variant="outline" size="sm" onClick={fetchProjects} className="mt-4">
            Try Again
          </Button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && displayedProjects.length === 0 && (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-10 text-center">
          <p className="font-display text-base font-semibold text-zinc-900 dark:text-white">
            No matching projects found
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Try adjusting your category filter or search query.
          </p>
          <Button variant="outline" size="sm" onClick={resetFilters} className="mt-4">
            Reset Filters
          </Button>
        </div>
      )}

      {/* Project Grid */}
      {!loading && !error && displayedProjects.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
