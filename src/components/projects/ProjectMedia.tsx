import { useState } from 'react';
import { BarChart3, Cpu, Disc3, GraduationCap, Layers, LineChart } from 'lucide-react';
import type { Project } from '../../shared/types';
import { cn } from '../../lib/utils';

interface ProjectMediaProps {
  project: Project;
  className?: string;
  aspectClassName?: string;
}

function ArchitecturalBlueprint({ project }: { project: Project }) {
  const variant = project.visualVariant;

  const iconMap = {
    mikfah: Cpu,
    'msme-analytics': BarChart3,
    'music-rec': Disc3,
    'data-dashboards': LineChart,
    'java-learning': GraduationCap,
    agroguard: Cpu,
    'resume-ai': Layers,
    'samaru-waste': Layers,
    safetrack: Layers,
    mcare: Layers,
  } as const;

  const Icon = iconMap[variant] ?? Layers;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-zinc-100 dark:bg-zinc-900 p-6">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-blue-600 dark:text-blue-400">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {project.filterGroup}
        </span>
      </div>

      {(variant === 'msme-analytics' || variant === 'data-dashboards') && (
        <div className="my-auto flex items-end gap-2 pt-5 h-24">
          {[42, 68, 54, 84, 72, 92, 65, 88].map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-t-sm ${
                idx === 5 || idx === 3
                  ? 'bg-blue-600 dark:bg-blue-500'
                  : 'bg-zinc-300 dark:bg-zinc-700'
              }`}
            />
          ))}
        </div>
      )}

      {variant === 'music-rec' && (
        <div className="my-auto space-y-2 pt-4">
          {[
            { label: 'Vector Similarity Pipeline', width: '88%' },
            { label: 'Preference Pattern Indexing', width: '74%' },
            { label: 'Candidate Track Ranking', width: '64%' },
          ].map((row) => (
            <div
              key={row.label}
              className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 p-2.5"
            >
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400">
                <span>{row.label}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  style={{ width: row.width }}
                  className="h-1.5 rounded-full bg-blue-600 dark:bg-blue-500"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pt-3 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
        <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
          {project.title}
        </span>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
          {project.technologies.slice(0, 2).join(', ')}
        </span>
      </div>
    </div>
  );
}

export function ProjectMedia({
  project,
  className,
  aspectClassName = 'aspect-[4/3]',
}: ProjectMediaProps) {
  const [imgError, setImgError] = useState(false);
  const hasImage = Boolean(project.image) && !imgError;

  const objectPositionClass =
    project.visualVariant === 'java-learning'
      ? 'object-cover object-[50%_20%]'
      : 'object-cover object-top';

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900',
        aspectClassName,
        className,
      )}
    >
      {hasImage ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={cn(
            'h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]',
            objectPositionClass,
          )}
        />
      ) : (
        <ArchitecturalBlueprint project={project} />
      )}
    </div>
  );
}
