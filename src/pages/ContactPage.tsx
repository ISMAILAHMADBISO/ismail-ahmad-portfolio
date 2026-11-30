import { ContactSection } from '../components/sections/ContactSection';
import { ProfilesSection } from '../components/sections/ProfilesSection';
import { ThemeToggle } from '../components/ui/ThemeToggle';

export function ContactPage() {
  return (
    <div>
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="space-y-1">
            <p className="font-mono text-xs text-blue-600 dark:text-blue-400">Get in Touch</p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
              Contact &amp; Inquiries
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <ContactSection />
      <ProfilesSection />
    </div>
  );
}
