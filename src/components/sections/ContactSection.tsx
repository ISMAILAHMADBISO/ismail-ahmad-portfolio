import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE_META } from '../../data/portfolio';
import { ContactForm } from '../forms/ContactForm';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-zinc-100/40 dark:bg-zinc-900/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                Contact
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
                Have a Project in Mind? Let&apos;s Build Something Meaningful.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Open to discussing software engineering roles, backend systems, AI/ML engineering projects, and technical collaborations.
              </p>
            </div>

            <div className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {PROFILE_META.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Phone</p>
                  <a
                    href="tel:+2347089459265"
                    className="font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors tabular-nums"
                  >
                    {PROFILE_META.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Location</p>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {PROFILE_META.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-6 text-xs font-medium">
              <a
                href="https://github.com/ISMAILAHMADBISO"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/ismail-ahmad-417147271"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01467ebfe53d072b19"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <span>Upwork</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
