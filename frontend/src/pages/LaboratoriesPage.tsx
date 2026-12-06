import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Building2, MapPin, Phone, Globe, ChevronRight, FlaskConical } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useLaboratories, useLaboratorySearch } from '@/hooks/useLaboratories';

const indianStates = ['', 'Delhi', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal', 'Gujarat', 'Telangana', 'Rajasthan'];

export default function LaboratoriesPage() {
  const [inputValue, setInputValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('');

  const isSearching = searchQuery.length >= 2;
  const { data: searchData, isLoading: searchLoading, error: searchError, refetch: searchRefetch } = useLaboratorySearch(searchQuery);
  const { data: listData, isLoading: listLoading, error: listError, refetch: listRefetch } = useLaboratories({
    page: 1, limit: 20, state: stateFilter || undefined,
  });

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchQuery(inputValue.trim());
  }

  const labs = isSearching ? (searchData?.data ?? []) : (listData?.data ?? []);
  const isLoading = isSearching ? searchLoading : listLoading;
  const error = isSearching ? searchError : listError;
  const refetch = isSearching ? searchRefetch : listRefetch;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="Laboratory Finder"
        description="Locate testing laboratories across India. Verify recognition at the official BIS portal."
      />

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm leading-relaxed text-orange-950 dark:border-orange-900/70 dark:bg-orange-950/40 dark:text-orange-100">
        <strong>Important:</strong> Laboratory recognition status, contact details, and testing capabilities shown are illustrative. Always verify current BIS recognition at <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">bis.gov.in</a> before engaging a laboratory for official testing.
      </div>

      <div className="mb-5 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
        <form onSubmit={handleSearch} className="flex min-w-0 gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input aria-label="Search laboratories by name, location, or capability" placeholder="Search name, city, or capability…" value={inputValue} onChange={e => setInputValue(e.target.value)} className="h-11 pl-10" />
          </div>
          <Button type="submit" className="h-11">Search</Button>
          {(inputValue || searchQuery) && (
            <Button type="button" variant="outline" className="h-11 px-3 sm:px-4" onClick={() => { setInputValue(''); setSearchQuery(''); }}>Clear</Button>
          )}
        </form>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter laboratories by state">
          {indianStates.map(s => (
            <button key={s} type="button" onClick={() => setStateFilter(s)} aria-pressed={stateFilter === s}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${stateFilter === s ? 'border-navy-800 bg-navy-800 text-white' : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'}`}>
              {s === '' ? 'All States' : s}
            </button>
          ))}
        </div>
      </div>

      {isLoading && <PageSkeleton count={6} layout="grid" />}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && labs.length === 0 && (
        <EmptyState title="No laboratories found" description="Try a different search term or state filter." />
      )}

      {!isLoading && !error && labs.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground mb-4">{labs.length} laborator{labs.length !== 1 ? 'ies' : 'y'} found</p>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {labs.map(lab => (
              <Card key={lab.id} className="h-full border-border/80">
                <CardContent className="flex h-full flex-col p-5">
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-600 text-white shadow-sm">
                      <Building2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h2 className="font-display font-semibold text-navy-900 dark:text-white">{lab.name}</h2>
                        {lab.isVerified
                          ? <Badge variant="success">Verified</Badge>
                          : <Badge variant="warning">Unconfirmed</Badge>}
                      </div>
                      <div className="mb-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="break-words">{lab.address}, {lab.city}, {lab.state}{lab.pincode ? ` – ${lab.pincode}` : ''}</span>
                      </div>
                      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                        {lab.phone && (
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Phone className="h-3 w-3" aria-hidden="true" />{lab.phone}
                          </span>
                        )}
                        {lab.website && (
                          <a href={lab.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 rounded text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            <Globe className="h-3 w-3" aria-hidden="true" />Website
                          </a>
                        )}
                      </div>
                      {lab.recognitionBody && (
                        <div className="mb-3">
                          <Badge variant="outline" className="max-w-full whitespace-normal border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100">
                            Accreditation/recognition: {lab.recognitionBody}
                          </Badge>
                        </div>
                      )}
                      {lab.capabilities && lab.capabilities.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                            <FlaskConical className="h-3 w-3" aria-hidden="true" /> Testing Capabilities
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {lab.capabilities.map((cap, i) => (
                              <Badge key={`${cap}-${i}`} variant="secondary" className="max-w-full whitespace-normal text-left text-xs">{cap}</Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <Link to={`/laboratories/${lab.id}`} className="mt-auto inline-flex items-center gap-1 self-start rounded text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                    View laboratory <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
