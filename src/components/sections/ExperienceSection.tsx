import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-zinc-200 dark:border-zinc-800/80 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Professional Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                Professional Experience
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Industry &amp; Engineering Roles
              </h2>
            </div>

            <div className="space-y-6">
              {EXPERIENCE_ITEMS.map((exp) => (
                <article
                  key={exp.organization}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                          {exp.organization}
                        </p>
                      </div>
                    </div>

                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                Education
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                Academic Foundation
              </h2>
            </div>

            <div className="space-y-4">
              {EDUCATION_ITEMS.map((edu) => (
                <article
                  key={edu.degree}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/60 p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-blue-600 dark:text-blue-400">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {edu.status}
                      </p>
                    </div>
                  </div>

                  {edu.coursework.length > 0 && (
                    <div className="mt-4 border-t border-zinc-100 dark:border-zinc-800 pt-4">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Relevant Coursework
                      </p>
                      <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {edu.coursework.join(', ')}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
