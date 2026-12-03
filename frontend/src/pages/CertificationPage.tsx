import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, AlertTriangle, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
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
    <div className="container max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">Certification Guidance</h1>
        <p className="text-muted-foreground">Understand BIS certification schemes, applicability, and the application process.</p>
      </div>

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="rounded-lg border border-amber-100 bg-amber-50 p-4 mb-6 text-sm text-amber-800">
        <strong>Important:</strong> Mandatory/voluntary applicability shown is illustrative. Official mandatoriness is determined by government notifications and BIS orders. Verify at <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="underline">bis.gov.in</a> before making compliance decisions.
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
              <h3 className="font-semibold text-navy-800 mb-1">{s.name}</h3>
              <p className="text-xs text-muted-foreground mb-2">{s.desc}</p>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                Learn more at BIS <ExternalLink className="h-3 w-3" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-5">
        {schemes.map(s => (
          <button key={s.key} onClick={() => setSchemeFilter(s.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${schemeFilter === s.key ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}>
            {s.label}
          </button>
        ))}
        <div className="w-px bg-border self-stretch mx-1" />
        {[{ key: '', label: 'All' }, { key: 'MANDATORY', label: 'Mandatory' }, { key: 'VOLUNTARY', label: 'Voluntary' }].map(a => (
          <button key={a.key} onClick={() => setApplicabilityFilter(a.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${applicabilityFilter === a.key ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}>
            {a.label}
          </button>
        ))}
      </div>

      {isLoading && <LoadingSpinner text="Loading certifications…" />}
      {error && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !error && items.length === 0 && <EmptyState title="No certifications found" />}

      {!isLoading && items.length > 0 && (
        <div className="grid gap-4">
          {items.map(cert => (
            <Card key={cert.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-navy-700" />
                  <span className="font-semibold">{schemeLabel(cert.scheme)}</span>
                  <ApplicabilityBadge value={cert.applicability} />
                  <VerificationBadge status={cert.verificationStatus} />
                </div>
                {cert.product && (
                  <Link to={`/products/${cert.product.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-navy-800 hover:text-primary mb-3">
                    {cert.product.name} <ChevronRight className="h-4 w-4" />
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
                    <a href={cert.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                      Apply at BIS Portal <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {cert.notes && <p className="text-xs text-orange-600 italic">{cert.notes}</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
