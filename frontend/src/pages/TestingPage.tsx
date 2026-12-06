import { Link } from 'react-router-dom';
import { FlaskConical, Building2, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useQuery } from '@tanstack/react-query';
import { testingApi, getApiErrorMessage } from '@/services/api';

export default function TestingPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['testing'],
    queryFn: () => testingApi.list({ limit: 50 }),
  });

  const items = data?.data ?? [];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="Testing Requirements"
        description="Testing categories and requirements for BIS-covered products."
      />

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-900 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-100">
        <strong>Note:</strong> Testing requirements shown are illustrative. Actual test parameters, methods, and pass/fail criteria are defined within each IS standard. Consult the specific IS document and a BIS-recognized laboratory for official testing procedures.
      </div>

      {isLoading && <PageSkeleton count={6} layout="grid" />}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && items.length === 0 && (
        <EmptyState title="No testing requirements found" description="Testing data will appear here once products are added." />
      )}

      {!isLoading && !error && items.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(req => (
            <Card key={req.id} className="h-full border-border/80">
              <CardContent className="h-full p-5">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-200">
                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2 className="font-display font-semibold text-foreground">{req.testName}</h2>
                      {req.isMandatory && <Badge variant="mandatory">Mandatory</Badge>}
                      <VerificationBadge status={req.verificationStatus} />
                    </div>
                    <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{req.testDescription}</p>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {req.standardReference && (
                        <span className="text-muted-foreground">Reference: <span className="font-mono font-medium text-foreground">{req.standardReference}</span></span>
                      )}
                      {req.product && (
                        <Link to={`/products/${req.product.id}`} className="inline-flex items-center gap-1 rounded text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                          {req.product.name} <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                    {req.laboratories && req.laboratories.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {req.laboratories.map(lt => (
                          lt.laboratory && (
                            <Link key={lt.id} to={`/laboratories/${lt.laboratory.id}`}>
                              <Badge variant="outline" className="text-xs">
                                <Building2 className="mr-1 h-3 w-3" aria-hidden="true" />{lt.laboratory.name}
                              </Badge>
                            </Link>
                          )
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
