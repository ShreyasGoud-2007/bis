import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, BookOpen, ExternalLink, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useStandards, useStandardSearch } from '@/hooks/useStandards';

function statusLabel(s: string) {
  if (s === 'ACTIVE') return <Badge variant="success">Active</Badge>;
  if (s === 'WITHDRAWN') return <Badge variant="destructive">Withdrawn</Badge>;
  return <Badge variant="warning">Under Revision</Badge>;
}

export default function StandardsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setInputValue(q);
    setSearchQuery(q);
  }, [searchParams]);

  const isSearching = searchQuery.length >= 2;
  const { data: searchData, isLoading: searchLoading, error: searchError, refetch: searchRefetch } = useStandardSearch(searchQuery);
  const { data: listData, isLoading: listLoading, error: listError, refetch: listRefetch } = useStandards({
    page: 1, limit: 20, status: statusFilter || undefined,
  });

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = inputValue.trim();
    setSearchQuery(q);
    setSearchParams(q ? { q } : {});
  }

  const standards = isSearching ? (searchData?.data ?? []) : (listData?.data ?? []);
  const isLoading = isSearching ? searchLoading : listLoading;
  const error = isSearching ? searchError : listError;
  const refetch = isSearching ? searchRefetch : listRefetch;

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="BIS Standards"
        description="Browse Indian Standards (IS) numbers, their scope, and applicable products."
      />

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
        <form onSubmit={handleSearch} className="mb-3 flex min-w-0 gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input aria-label="Search standards" placeholder="Search IS numbers, titles, scope…" value={inputValue} onChange={e => setInputValue(e.target.value)} className="h-11 pl-10" />
          </div>
          <Button type="submit" className="h-11">Search</Button>
          {(inputValue || searchQuery) && (
            <Button type="button" variant="outline" className="h-11 px-3 sm:px-4" onClick={() => { setInputValue(''); setSearchQuery(''); setSearchParams({}); }}>Clear</Button>
          )}
        </form>
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter standards by status">
          {['', 'ACTIVE', 'WITHDRAWN', 'UNDER_REVISION'].map(s => (
            <button key={s} type="button" onClick={() => setStatusFilter(s)} aria-pressed={statusFilter === s}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${statusFilter === s ? 'border-navy-800 bg-navy-800 text-white' : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}>
              {s === '' ? 'All' : s === 'UNDER_REVISION' ? 'Under Revision' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {isLoading && <PageSkeleton count={5} />}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && standards.length === 0 && (
        <EmptyState title="No standards found" description={searchQuery ? `No results for "${searchQuery}".` : 'No standards available.'} />
      )}

      {!isLoading && !error && standards.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground mb-4">{standards.length} standard{standards.length !== 1 ? 's' : ''} {isSearching ? `for "${searchQuery}"` : ''}</p>
          <div className="grid gap-4">
            {standards.map(std => (
              <Card key={std.id} className="group border-border/80 transition-colors hover:border-primary/30">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-indigo-600 text-white shadow-sm">
                      <BookOpen className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-navy-800 text-lg">{std.isNumber}</span>
                        {statusLabel(std.status)}
                        <VerificationBadge status={std.verificationStatus} />
                        {std.publishedYear && <span className="text-xs text-muted-foreground">Published {std.publishedYear}</span>}
                      </div>
                      <h2 className="mb-1 font-display font-semibold text-navy-900 transition-colors group-hover:text-primary dark:text-white">{std.title}</h2>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{std.scope}</p>
                      <div className="flex flex-wrap items-center gap-3">
                        {std.sourceUrl && (
                          <a href={std.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded text-xs text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            Official Source <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                        <Link to={`/standards/${std.id}`} className="inline-flex items-center gap-1 rounded text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                          View Details <ChevronRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
