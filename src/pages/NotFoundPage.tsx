import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { buttonClasses } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
        The page you requested does not exist or may have moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className={buttonClasses('primary', 'md')}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
        <Link to="/projects" className={buttonClasses('outline', 'md')}>
          <span>Browse Projects</span>
        </Link>
      </div>
    </div>
  );
}
