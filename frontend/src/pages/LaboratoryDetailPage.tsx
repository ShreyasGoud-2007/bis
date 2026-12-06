import { useParams } from 'react-router-dom';
import { Building2, Phone, Globe, ExternalLink, FlaskConical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useLaboratory } from '@/hooks/useLaboratories';

export default function LaboratoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useLaboratory(id!);

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 animate-fade-in">
        <PageHeader title="Laboratory details" description="Loading laboratory information…" breadcrumbs={[{ label: 'Laboratories', to: '/laboratories' }]} />
        <PageSkeleton count={2} />
      </div>
    );
  }
  if (error || !data?.data) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-8 animate-fade-in">
        <PageHeader title="Laboratory details" description="View location, contact information, and testing capabilities." breadcrumbs={[{ label: 'Laboratories', to: '/laboratories' }]} />
        <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />
      </div>
    );
  }

  const lab = data.data;
  const capabilities: string[] = Array.isArray(lab.capabilities) ? lab.capabilities : [];

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 animate-fade-in">
      <PageHeader
        title={lab.name}
        description={`${lab.address}, ${lab.city}, ${lab.state}${lab.pincode ? ` – ${lab.pincode}` : ''}`}
        breadcrumbs={[{ label: 'Laboratories', to: '/laboratories' }]}
      />
      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-600 text-white shadow-sm">
          <Building2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {lab.isVerified
              ? <Badge variant="success">Verified</Badge>
              : <Badge variant="warning">Unconfirmed – verify at BIS portal</Badge>}
            {lab.recognitionBody && (
              <Badge variant="outline" className="max-w-full whitespace-normal border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100">
                Accreditation/recognition: {lab.recognitionBody}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <Card className="mb-5 border-border/80">
        <CardContent className="p-5">
          <h2 className="mb-3 font-display font-semibold text-navy-900 dark:text-white">Contact Details</h2>
          <div className="grid gap-2 text-sm">
            {lab.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <span>{lab.phone}</span>
              </div>
            )}
            {lab.website && (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <a href={lab.website} target="_blank" rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-1 break-all rounded text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  {lab.website} <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
            {lab.recognitionBody && (
              <div className="text-muted-foreground">
                Recognition: <span className="text-foreground font-medium">{lab.recognitionBody}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-5 border-border/80">
          <CardContent className="p-5">
            <h2 className="mb-3 flex items-center gap-2 font-display font-semibold text-navy-900 dark:text-white">
              <FlaskConical className="h-4 w-4 text-purple-600 dark:text-purple-300" aria-hidden="true" /> Testing Capabilities
            </h2>
            {capabilities.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {capabilities.map((cap, i) => (
                  <Badge key={`${cap}-${i}`} variant="secondary" className="max-w-full whitespace-normal px-3 py-1 text-left text-sm">{cap}</Badge>
                ))}
              </div>
            ) : (
              <EmptyState title="No capabilities listed" description="Testing capabilities have not been added for this laboratory." />
            )}
          </CardContent>
      </Card>

      {lab.officialUrl && (
        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-900 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-100">
          <strong>Important:</strong> Always verify laboratory recognition status directly at the official BIS portal before engaging for testing.
          <div className="mt-2">
            <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded font-medium underline underline-offset-2 hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:hover:text-sky-200">
              Verify at BIS Portal <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
