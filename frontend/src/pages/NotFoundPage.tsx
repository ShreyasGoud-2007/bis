import { Link } from 'react-router-dom';
import { Compass, Home, MapPin, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/PageHeader';

export default function NotFoundPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="Page not found"
        description="This page may have moved, or the address might be incorrect. Use the link below to get back on track."
      />
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14">
        <div className="relative mx-auto mb-6 flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-navy-100 to-saffron-100 text-navy-800 dark:from-navy-900 dark:to-amber-950 dark:text-saffron-200" aria-hidden="true">
          <Compass className="h-20 w-20 opacity-80" strokeWidth={1.4} />
          <span className="absolute -right-1 top-3 rounded-full bg-card p-2 text-saffron-700 shadow-sm dark:text-saffron-300">
            <MapPin className="h-6 w-6" />
          </span>
          <span className="absolute -bottom-1 -left-2 rounded-full bg-card p-2 text-primary shadow-sm">
            <SearchX className="h-6 w-6" />
          </span>
        </div>
        <p className="mb-2 font-display text-5xl font-extrabold tracking-tight text-navy-900 dark:text-white">404</p>
        <p className="mb-7 text-sm leading-relaxed text-muted-foreground">
          We couldn’t find the page you were looking for.
        </p>
        <Button asChild variant="accent" className="gap-2">
          <Link to="/">
            <Home className="h-4 w-4" aria-hidden="true" /> Back to home
          </Link>
        </Button>
      </div>
    </div>
  );
}
