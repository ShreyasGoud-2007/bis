import { Link } from 'react-router-dom';
import { ExternalLink, Shield } from 'lucide-react';

const moduleLinks = [
  { label: 'Product Search', to: '/products' },
  { label: 'BIS Standards', to: '/standards' },
  { label: 'Testing Requirements', to: '/testing' },
  { label: 'Certification Guidance', to: '/certification' },
];

const resourceLinks = [
  { label: 'Document Checklist', to: '/documents' },
  { label: 'Laboratory Finder', to: '/laboratories' },
  { label: 'About BISConnect', to: '/about' },
];

const officialLinks = [
  { label: 'BIS Official Website', href: 'https://www.bis.gov.in/' },
  { label: 'BIS Services Portal', href: 'https://www.services.bis.gov.in/' },
  { label: 'BIS Care Portal', href: 'https://www.biscare.in/' },
];

const linkClass = 'text-sm text-slate-300 transition-colors hover:text-white';

export function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-slate-200">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <Link to="/" className="mb-4 inline-flex items-center gap-2.5" aria-label="BISConnect home">
              <span className="rounded-xl bg-white/10 p-2 text-white">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-white">BISConnect</span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-300">
              A clearer path to BIS standards, certification guidance, testing, and resources for Indian businesses.
            </p>
          </div>

          <nav aria-label="Footer modules">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Modules</h2>
            <ul className="space-y-3">
              {moduleLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer resources">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Resources</h2>
            <ul className="space-y-3">
              {resourceLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>{link.label}</Link>
                </li>
              ))}
              {officialLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} inline-flex items-center gap-1`}
                  >
                    {link.label} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Disclaimer</h2>
            <p className="text-sm leading-relaxed text-slate-300">
              BISConnect provides compliance guidance only. It does not certify products or replace official BIS
              information. Data may be illustrative or unverified; confirm requirements with BIS before relying on them.
            </p>
            <a
              href="https://www.bis.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-saffron-300 transition-colors hover:text-saffron-200"
            >
              Verify at bis.gov.in <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} BISConnect – Compliance Hub.
          </p>
          <p className="text-xs text-slate-400">Always verify compliance requirements with official BIS sources.</p>
        </div>
      </div>
    </footer>
  );
}
