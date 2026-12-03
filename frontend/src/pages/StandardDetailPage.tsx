import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, ExternalLink, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { ErrorState } from '@/components/shared/ErrorState';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useStandard } from '@/hooks/useStandards';

export default function StandardDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useStandard(id!);

  if (isLoading) return <LoadingSpinner text="Loading standard…" className="py-24" />;
  if (error || !data?.data) return <ErrorState onRetry={() => refetch()} />;

  const std = data.data;

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <Link to="/standards">
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Standards
        </Button>
      </Link>

      <DemoDisclaimer />

      <div className="mt-6 flex flex-col md:flex-row md:items-start gap-4 mb-6">
        <div className="rounded-xl bg-indigo-50 p-4 flex-shrink-0">
          <BookOpen className="h-10 w-10 text-indigo-700" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono font-bold text-navy-800 text-2xl">{std.isNumber}</span>
            <VerificationBadge status={std.verificationStatus} />
            {std.status === 'ACTIVE' && <Badge variant="success">Active</Badge>}
            {std.publishedYear && <span className="text-sm text-muted-foreground">Published {std.publishedYear}</span>}
          </div>
          <h1 className="text-2xl font-bold text-navy-900 mb-2">{std.title}</h1>
          <p className="text-muted-foreground leading-relaxed">{std.scope}</p>
        </div>
      </div>

      <Card className="mb-6">
        <CardContent className="p-5">
          <h2 className="font-semibold mb-2">Description</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{std.description}</p>
          {std.sourceUrl && (
            <a href={std.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs text-primary hover:underline">
              Official BIS Reference <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </CardContent>
      </Card>

      {std.products && std.products.length > 0 && (
        <div>
          <h2 className="font-semibold text-navy-900 mb-3">Products Using This Standard</h2>
          <div className="grid gap-3">
            {std.products.map(ps => ps.product && (
              <Link key={ps.id} to={`/products/${ps.product.id}`}>
                <Card className="hover:shadow-sm transition-shadow hover:border-primary/30">
                  <CardContent className="p-4 flex items-center gap-3">
                    <Package className="h-5 w-5 text-navy-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-sm">{ps.product.name}</p>
                      <p className="text-xs text-muted-foreground">{ps.product.category?.name}</p>
                    </div>
                    {ps.isPrimary && <Badge variant="navy" className="ml-auto text-xs">Primary</Badge>}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
