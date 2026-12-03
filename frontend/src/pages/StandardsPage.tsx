import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, BookOpen, ExternalLink, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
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
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">BIS Standards</h1>
        <p className="text-muted-foreground">Browse Indian Standards (IS) numbers, their scope, and applicable products.</p>
      </div>

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search IS numbers, titles, scope…" value={inputValue} onChange={e => setInputValue(e.target.value)} className="pl-10" />
          </div>
          <Button type="submit">Search</Button>
          {(inputValue || searchQuery) && (
            <Button type="button" variant="outline" onClick={() => { setInputValue(''); setSearchQuery(''); setSearchParams({}); }}>Clear</Button>
          )}
        </form>
        <div className="flex gap-2">
          {['', 'ACTIVE', 'WITHDRAWN', 'UNDER_REVISION'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${statusFilter === s ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}>
              {s === '' ? 'All' : s === 'UNDER_REVISION' ? 'Under Revision' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {isLoading && <LoadingSpinner text="Loading standards…" />}
      {error && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !error && standards.length === 0 && (
        <EmptyState title="No standards found" description={searchQuery ? `No results for "${searchQuery}".` : 'No standards available.'} />
      )}

      {!isLoading && standards.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground mb-4">{standards.length} standard{standards.length !== 1 ? 's' : ''} {isSearching ? `for "${searchQuery}"` : ''}</p>
          <div className="grid gap-4">
            {standards.map(std => (
              <Card key={std.id} className="hover:shadow-md transition-shadow hover:border-primary/30 group">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-start gap-3">
                    <div className="rounded-lg bg-indigo-50 p-3 flex-shrink-0">
                      <BookOpen className="h-6 w-6 text-indigo-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-navy-800 text-lg">{std.isNumber}</span>
                        {statusLabel(std.status)}
                        <VerificationBadge status={std.verificationStatus} />
                        {std.publishedYear && <span className="text-xs text-muted-foreground">Published {std.publishedYear}</span>}
                      </div>
                      <h3 className="font-semibold text-navy-900 mb-1 group-hover:text-primary transition-colors">{std.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{std.scope}</p>
                      <div className="flex flex-wrap items-center gap-3">
                        {std.sourceUrl && (
                          <a href={std.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                            Official Source <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <Link to={`/standards/${std.id}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline opacity-0 group-hover:opacity-100 transition-opacity">
                          View Details <ChevronRight className="h-3 w-3" />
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
