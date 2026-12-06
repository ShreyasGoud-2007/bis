import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useCertifications } from '@/hooks/useCertification';

function schemeLabel(s: string) {
  const map: Record<string, string> = { ISI_MARK: 'ISI Mark', CRS: 'CRS', FMCS: 'FMCS', ECO_MARK: 'Eco Mark', HALLMARK: 'Hallmark', OTHER: 'Other' };
  return map[s] ?? s;
}

function ApplicabilityBadge({ value }: { value: string }) {
  if (value === 'MANDATORY') return <Badge variant="mandatory">Mandatory</Badge>;
  if (value === 'VOLUNTARY') return <Badge variant="voluntary">Voluntary</Badge>;
  if (value === 'NOT_APPLICABLE') return <Badge variant="secondary">Not Applicable</Badge>;
  return <Badge variant="warning">Unverified</Badge>;
}

const schemes = [
  { key: '', label: 'All Schemes' },
  { key: 'ISI_MARK', label: 'ISI Mark' },
  { key: 'CRS', label: 'CRS' },
  { key: 'FMCS', label: 'FMCS' },
  { key: 'ECO_MARK', label: 'Eco Mark' },
  { key: 'HALLMARK', label: 'Hallmark' },
];

export default function CertificationPage() {
  const [schemeFilter, setSchemeFilter] = useState('');
  const [applicabilityFilter, setApplicabilityFilter] = useState('');

  const { data, isLoading, error, refetch } = useCertifications({
    limit: 50,
    scheme: schemeFilter || undefined,
    applicability: applicabilityFilter || undefined,
  });

  const items = data?.data ?? [];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="Certification Guidance"
        description="Understand BIS certification schemes, applicability, and the application process."
      />

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
        <strong>Important:</strong> Mandatory/voluntary applicability shown is illustrative. Official mandatoriness is determined by government notifications and BIS orders. Verify at <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">bis.gov.in</a> before making compliance decisions.
      </div>

      {/* Scheme info cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {[
          { name: 'ISI Mark', desc: 'The most common BIS certification for manufactured products. Mandatory for many product categories covered under BIS Act.', url: 'https://www.bis.gov.in/' },
          { name: 'CRS (Compulsory Registration Scheme)', desc: 'For electronics and IT products. Manufacturers/importers register products on the BIS portal and self-declare conformity.', url: 'https://www.services.bis.gov.in/' },
          { name: 'FMCS (Foreign Manufacturers Certification)', desc: 'Allows overseas manufacturers to obtain the ISI Mark for products exported to India.', url: 'https://www.bis.gov.in/' },
          { name: 'Hallmarking', desc: 'Mandatory certification for gold and silver jewellery sold in India, ensuring purity standards.', url: 'https://www.bis.gov.in/' },
        ].map(s => (
          <Card key={s.name} className="border-l-4 border-l-navy-700">
            <CardContent className="p-4">
              <h2 className="mb-1 font-display font-semibold text-navy-900 dark:text-white">{s.name}</h2>
              <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Learn more at BIS <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="mb-5 space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by certification scheme">
          {schemes.map(s => (
            <button key={s.key} type="button" onClick={() => setSchemeFilter(s.key)} aria-pressed={schemeFilter === s.key}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${schemeFilter === s.key ? 'border-navy-800 bg-navy-800 text-white' : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by applicability">
          {[{ key: '', label: 'All applicability' }, { key: 'MANDATORY', label: 'Mandatory' }, { key: 'VOLUNTARY', label: 'Voluntary' }].map(a => (
            <button key={a.key} type="button" onClick={() => setApplicabilityFilter(a.key)} aria-pressed={applicabilityFilter === a.key}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${applicabilityFilter === a.key ? 'border-navy-800 bg-navy-800 text-white' : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}>
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading && <PageSkeleton count={4} />}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && items.length === 0 && <EmptyState title="No certifications found" />}

      {!isLoading && !error && items.length > 0 && (
        <div className="grid gap-4">
          {items.map(cert => (
            <Card key={cert.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span className="font-display font-semibold">{schemeLabel(cert.scheme)}</span>
                  <ApplicabilityBadge value={cert.applicability} />
                  <VerificationBadge status={cert.verificationStatus} />
                </div>
                {cert.product && (
                  <Link to={`/products/${cert.product.id}`} className="mb-3 inline-flex items-center gap-1 rounded text-sm font-medium text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    {cert.product.name} <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {cert.applicationProcess && (
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Application Process</p>
                    <p className="text-sm">{cert.applicationProcess}</p>
                  </div>
                )}
                <div className="flex flex-wrap gap-3 mt-2">
                  {cert.officialUrl && (
                    <a href={cert.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                      Apply at BIS Portal <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {cert.notes && <p className="text-xs italic text-orange-700 dark:text-orange-300">{cert.notes}</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
