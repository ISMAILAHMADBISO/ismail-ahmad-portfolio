import { ACHIEVEMENTS } from '../../data/portfolio';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/40 dark:bg-zinc-900/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            Achievements &amp; Recognition
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
            Incubations, Leadership &amp; Innovation Milestones
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-5 sm:p-6"
            >
              <span className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400 tabular-nums pt-0.5">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
