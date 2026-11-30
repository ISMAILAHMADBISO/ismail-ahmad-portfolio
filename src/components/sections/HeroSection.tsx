import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Compass,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { AVAILABILITY_CONFIG, PROFILE_META } from '../../data/portfolio';
import { buttonClasses } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';

export function HeroSection() {
  const [photoError, setPhotoError] = useState(false);

  const statusText = AVAILABILITY_CONFIG.availableForEmployment
    ? AVAILABILITY_CONFIG.employmentLabel
    : AVAILABILITY_CONFIG.collaborationLabel;

  return (
    <section className="relative border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8">
        {/* Utility strip above hero split */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{PROFILE_META.location}</span>
            </span>
            {AVAILABILITY_CONFIG.showIndicator && (
              <>
                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">|</span>
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{statusText}</span>
              </>
            )}
          </div>
          <ThemeToggle />
        </div>

        {/* Split-screen hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-8 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium tracking-wide text-blue-600 dark:text-blue-400">
                {PROFILE_META.name} | {PROFILE_META.title}
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] text-balance">
                {PROFILE_META.headline}
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {PROFILE_META.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/projects" className={buttonClasses('primary', 'lg')}>
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={PROFILE_META.cvDownloadUrl}
                download="Ismail_Ahmad_CV.pdf"
                className={buttonClasses('outline', 'lg')}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <Link to="/contact" className={buttonClasses('ghost', 'lg')}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social / Profile Links */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm text-zinc-600 dark:text-zinc-400">
              <a
                href="https://github.com/ISMAILAHMADBISO"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/ismail-ahmad-417147271"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01467ebfe53d072b19"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Upwork</span>
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Compact Circular Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-center lg:items-end"
          >
            <div className="flex flex-col items-center text-center rounded-2xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-zinc-900/50 p-7 w-full max-w-xs">
              <div className="h-40 w-40 sm:h-44 sm:w-44 overflow-hidden rounded-full border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 shrink-0">
                {!photoError ? (
                  <img
                    src={PROFILE_META.headshotPath}
                    alt="Portrait of Ismail Ahmad"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-display text-3xl font-bold text-zinc-900 dark:text-white">
                      IA
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-1">
                <p className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  {PROFILE_META.name}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  B.Eng. Computer Engineering, ABU Zaria
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Founder, AgroGuard
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary row below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-zinc-200 dark:border-zinc-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Education</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-white tabular-nums">
              400 Level, ABU Zaria (2028)
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Industry Experience</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-white">
              AI/ML Intern, Cognifyz Tech
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Entrepreneurship</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-white">
              Founder &amp; CEO, AgroGuard
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Focus Domains</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-950 dark:text-white">
              AI/ML, Backend &amp; IoT
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
