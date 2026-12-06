import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface PageBreadcrumb {
  label: string;
  to: string;
}

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbs?: PageBreadcrumb[];
  eyebrow?: string;
  variant?: 'default' | 'hero';
}

export function PageHeader({
  title,
  description,
  breadcrumbs = [],
  eyebrow,
  variant = 'default',
}: PageHeaderProps) {
  const hero = variant === 'hero';

  return (
    <header className={hero
      ? 'mb-8 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-4 py-12 text-white sm:py-16'
      : 'mb-6'}>
      <div className={hero ? 'mx-auto max-w-5xl' : ''}>
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            <li>
              <Link
                to="/"
                className={`inline-flex items-center gap-1 rounded px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${hero ? 'text-blue-100 hover:text-white focus-visible:ring-offset-navy-900' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Home</span>
              </Link>
            </li>
            {breadcrumbs.map(item => (
              <li key={`${item.to}-${item.label}`} className="flex items-center gap-1.5">
                <ChevronRight className={`h-3.5 w-3.5 ${hero ? 'text-blue-200/70' : 'text-muted-foreground/70'}`} aria-hidden="true" />
                <Link
                  to={item.to}
                  className={`rounded px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${hero ? 'text-blue-100 hover:text-white focus-visible:ring-offset-navy-900' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex min-w-0 items-center gap-1.5" aria-current="page">
              <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${hero ? 'text-blue-200/70' : 'text-muted-foreground/70'}`} aria-hidden="true" />
              <span className={`truncate px-1 py-1 font-medium ${hero ? 'text-white' : 'text-foreground'}`}>{title}</span>
            </li>
          </ol>
        </nav>
        {eyebrow && (
          <p className={`mb-2 text-xs font-bold uppercase tracking-[0.16em] ${hero ? 'text-saffron-300' : 'text-saffron-700 dark:text-saffron-300'}`}>
            {eyebrow}
          </p>
        )}
        <h1 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${hero ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
          {title}
        </h1>
        <p className={`mt-2 max-w-3xl text-sm leading-relaxed sm:text-base ${hero ? 'text-blue-100' : 'text-muted-foreground'}`}>
          {description}
        </p>
      </div>
    </header>
  );
}
