import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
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

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-navy-900/20 bg-navy-900 shadow-md">
      <div className="container flex h-16 items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="rounded-lg bg-white/10 p-1.5 group-hover:bg-white/20 transition-colors">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold text-white tracking-tight">BISConnect</span>
            <span className="text-xs text-blue-200 block leading-none">Compliance Hub</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* BIS Portal link */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href="https://www.bis.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-200 hover:text-white underline underline-offset-2 transition-colors"
          >
            Official BIS Portal ↗
          </a>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden text-white hover:bg-white/10"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-navy-900 pb-3">
          <div className="container flex flex-col gap-1 pt-2">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'px-3 py-2 rounded-md text-sm font-medium',
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href="https://www.bis.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-xs text-blue-300 hover:text-white"
            >
              Official BIS Portal ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
