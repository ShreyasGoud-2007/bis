import { Link } from 'react-router-dom';
import { FlaskConical, Building2, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useQuery } from '@tanstack/react-query';
import { testingApi } from '@/services/api';

export default function TestingPage() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['testing'],
    queryFn: () => testingApi.list({ limit: 50 }),
  });

  const items = data?.data ?? [];

  return (
    <div className="container max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">Testing Requirements</h1>
        <p className="text-muted-foreground">Testing categories and requirements for BIS-covered products.</p>
      </div>

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 mb-6 text-sm text-blue-800">
        <strong>Note:</strong> Testing requirements shown are illustrative. Actual test parameters, methods, and pass/fail criteria are defined within each IS standard. Consult the specific IS document and a BIS-recognized laboratory for official testing procedures.
      </div>

      {isLoading && <LoadingSpinner text="Loading testing requirements…" />}
      {error && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !error && items.length === 0 && (
        <EmptyState title="No testing requirements found" description="Testing data will appear here once products are added." />
      )}

      {!isLoading && items.length > 0 && (
        <div className="grid gap-4">
          {items.map(req => (
            <Card key={req.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="rounded-lg bg-purple-50 p-3 flex-shrink-0 h-fit">
                    <FlaskConical className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-semibold">{req.testName}</h3>
                      {req.isMandatory && <Badge variant="mandatory">Mandatory</Badge>}
                      <VerificationBadge status={req.verificationStatus} />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{req.testDescription}</p>
                    <div className="flex flex-wrap gap-3 text-xs">
                      {req.standardReference && (
                        <span className="text-muted-foreground">Reference: <span className="font-mono font-medium text-navy-700">{req.standardReference}</span></span>
                      )}
                      {req.product && (
                        <Link to={`/products/${req.product.id}`} className="inline-flex items-center gap-1 text-primary hover:underline">
                          {req.product.name} <ChevronRight className="h-3 w-3" />
                        </Link>
                      )}
                    </div>
                    {req.laboratories && req.laboratories.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {req.laboratories.map(lt => (
                          lt.laboratory && (
                            <Link key={lt.id} to={`/laboratories/${lt.laboratory.id}`}>
                              <Badge variant="outline" className="text-xs hover:bg-accent cursor-pointer">
                                <Building2 className="h-3 w-3 mr-1" />{lt.laboratory.name}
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
