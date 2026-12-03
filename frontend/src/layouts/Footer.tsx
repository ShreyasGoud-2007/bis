import { Link } from 'react-router-dom';
import { Shield, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-navy-950 text-blue-100">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="rounded-lg bg-white/10 p-1.5">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-white">BISConnect</span>
            </div>
            <p className="text-sm text-blue-300 leading-relaxed">
              Compliance Hub for BIS Standards identification and guidance for Indian industries, MSMEs, and manufacturers.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Navigate</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Product Search', to: '/products' },
                { label: 'BIS Standards', to: '/standards' },
                { label: 'Testing Requirements', to: '/testing' },
                { label: 'Certification Guidance', to: '/certification' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-blue-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Resources</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Document Checklist', to: '/documents' },
                { label: 'Laboratory Finder', to: '/laboratories' },
                { label: 'About BISConnect', to: '/about' },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-blue-300 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official links */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Official BIS Resources</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'BIS Official Website', href: 'https://www.bis.gov.in/' },
                { label: 'BIS Services Portal', href: 'https://www.services.bis.gov.in/' },
                { label: 'BIS Care Portal', href: 'https://www.biscare.in/' },
              ].map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-300 hover:text-white transition-colors"
                  >
                    {l.label} <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-blue-400">
            © {new Date().getFullYear()} BISConnect – Compliance Hub. All demonstration data only.
          </p>
          <p className="text-xs text-blue-400 text-center md:text-right max-w-md">
            This system provides compliance guidance only. It does not certify any product as BIS-compliant. Always verify with official BIS sources.
          </p>
        </div>
      </div>
    </footer>
  );
}
