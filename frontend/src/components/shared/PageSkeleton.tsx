import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

interface PageSkeletonProps {
  count?: number;
  layout?: 'list' | 'grid';
}

export function PageSkeleton({ count = 4, layout = 'list' }: PageSkeletonProps) {
  return (
    <div
      className={`grid gap-4 ${layout === 'grid' ? 'sm:grid-cols-2' : ''}`}
      role="status"
      aria-label="Loading content"
    >
      <span className="sr-only">Loading content…</span>
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} className="h-full">
          <CardContent className="flex gap-4 p-5">
            <Skeleton className="h-12 w-12 shrink-0 rounded-2xl" />
            <div className="min-w-0 flex-1 space-y-3">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <div className="flex gap-2 pt-1">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
