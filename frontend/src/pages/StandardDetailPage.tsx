import { useParams, Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Package } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useStandard } from '@/hooks/useStandards';

export default function StandardDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useStandard(id!);

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8 animate-fade-in">
        <PageHeader title="Standard details" description="Loading standard information…" breadcrumbs={[{ label: 'Standards', to: '/standards' }]} />
        <PageSkeleton count={1} />
      </div>
    );
  }
  if (error || !data?.data) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8 animate-fade-in">
        <PageHeader title="Standard details" description="View the scope, references, and associated products for an Indian Standard." breadcrumbs={[{ label: 'Standards', to: '/standards' }]} />
        <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />
      </div>
    );
  }

  const std = data.data;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 animate-fade-in">
      <PageHeader
        title={std.title}
        description={std.scope}
        breadcrumbs={[{ label: 'Standards', to: '/standards' }]}
        eyebrow={std.isNumber}
      />
      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-indigo-600 text-white shadow-sm">
          <BookOpen className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <VerificationBadge status={std.verificationStatus} />
            {std.status === 'ACTIVE' && <Badge variant="success">Active</Badge>}
            {std.status === 'WITHDRAWN' && <Badge variant="destructive">Withdrawn</Badge>}
            {std.status === 'UNDER_REVISION' && <Badge variant="warning">Under Revision</Badge>}
            {std.publishedYear && <span className="text-sm text-muted-foreground">Published {std.publishedYear}</span>}
          </div>
        </div>
      </div>

      <Card className="mb-6 border-border/80">
        <CardContent className="p-5">
          <h2 className="mb-2 font-display font-semibold text-navy-900 dark:text-white">Description</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{std.description}</p>
          {std.sourceUrl && (
            <a href={std.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 rounded text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              Official BIS Reference <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </CardContent>
      </Card>

      <section aria-labelledby="related-products-heading">
        <h2 id="related-products-heading" className="mb-3 font-display font-semibold text-navy-900 dark:text-white">Products Using This Standard</h2>
        {std.products && std.products.length > 0 ? (
          <div className="grid gap-3">
            {std.products.map(ps => ps.product && (
              <Link key={ps.id} to={`/products/${ps.product.id}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4">
                <Card className="border-border/80 transition-colors hover:border-primary/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Package className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{ps.product.name}</p>
                      <p className="text-xs text-muted-foreground">{ps.product.category?.name}</p>
                    </div>
                    {ps.isPrimary && <Badge variant="navy" className="ml-auto shrink-0 text-xs">Primary</Badge>}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="No linked products" description="Products associated with this standard will appear here when available." />
        )}
      </section>
    </div>
  );
}
