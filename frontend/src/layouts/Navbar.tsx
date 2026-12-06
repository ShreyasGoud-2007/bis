import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Shield, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Standards', to: '/standards' },
  { label: 'Testing', to: '/testing' },
  { label: 'Certification', to: '/certification' },
  { label: 'Documents', to: '/documents' },
  { label: 'Laboratories', to: '/laboratories' },
  { label: 'About', to: '/about' },
];

function isCurrentPage(pathname: string, to: string) {
  return to === '/'
    ? pathname === '/'
    : pathname === to || pathname.startsWith(`${to}/`);
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(
    () => window.localStorage.getItem('bisconnect-theme') === 'dark',
  );
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 0);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('bisconnect-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const navClass = (to: string, mobile = false) => {
    const active = isCurrentPage(location.pathname, to);
    return cn(
      'relative font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
      mobile
        ? 'block rounded-xl px-4 py-3 text-base'
        : 'px-2.5 py-2 text-sm after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-saffron-500 after:transition-transform after:duration-300',
      active
        ? 'text-navy-900 dark:text-white'
        : 'text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white',
      !mobile && (active ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'),
      mobile && active && 'bg-slate-100 dark:bg-slate-800',
      mobile && !active && 'hover:bg-slate-100 dark:hover:bg-slate-800',
    );
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl transition-shadow duration-200 dark:border-slate-800/80 dark:bg-slate-950/90',
        isScrolled && 'shadow-md',
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="BISConnect home">
          <span className="rounded-xl bg-navy-800 p-2 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-display text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              BISConnect
            </span>
            <span className="hidden text-[11px] leading-tight text-slate-500 sm:block dark:text-slate-400">
              Compliance Hub
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {navLinks.map(link => {
            const active = isCurrentPage(location.pathname, link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={navClass(link.to)}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <a
            href="https://www.bis.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="mr-2 hidden text-xs font-medium text-slate-600 transition-colors hover:text-navy-800 xl:inline-flex dark:text-slate-300 dark:hover:text-white"
          >
            Official BIS Portal <span aria-hidden="true" className="ml-1">↗</span>
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-slate-600 hover:text-navy-800 dark:text-slate-300 dark:hover:text-white"
            onClick={() => setIsDark(dark => !dark)}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-700 dark:text-slate-200"
            onClick={() => setOpen(value => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden',
          open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0',
        )}
        aria-hidden={!open}
      >
        <nav className="overflow-hidden border-t border-slate-200/80 dark:border-slate-800/80" aria-label="Mobile navigation">
          <div className="container flex flex-col gap-1 py-3">
            {navLinks.map(link => {
              const active = isCurrentPage(location.pathname, link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={navClass(link.to, true)}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href="https://www.bis.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-4 py-3 text-base font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              Official BIS Portal <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
