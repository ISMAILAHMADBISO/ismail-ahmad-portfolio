import { ExternalLink } from 'lucide-react';
import { PROFESSIONAL_PROFILES } from '../../data/portfolio';

export function ProfilesSection() {
  return (
    <section id="profiles" className="border-b border-zinc-200 dark:border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            Professional Profiles &amp; Live Platforms
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
            Verified Engineering Profiles &amp; Deployments
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONAL_PROFILES.map((profile) => (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-5 transition-colors duration-150 hover:border-blue-600/60 dark:hover:border-blue-500/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{profile.category}</p>
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                  {profile.name}
                </h3>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {profile.handle}
                </p>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
