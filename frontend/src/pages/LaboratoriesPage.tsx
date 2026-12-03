import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Building2, MapPin, Phone, Globe, ChevronRight, FlaskConical } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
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
    <div className="container max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">Laboratory Finder</h1>
        <p className="text-muted-foreground">Locate testing laboratories across India. Verify recognition at the official BIS portal.</p>
      </div>

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="rounded-lg border border-orange-100 bg-orange-50 p-4 mb-6 text-sm text-orange-800">
        <strong>Important:</strong> Laboratory recognition status, contact details, and testing capabilities shown are illustrative. Always verify current BIS recognition at <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="underline">bis.gov.in</a> before engaging a laboratory for official testing.
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name, city, or capability…" value={inputValue} onChange={e => setInputValue(e.target.value)} className="pl-10" />
          </div>
          <Button type="submit">Search</Button>
          {(inputValue || searchQuery) && (
            <Button type="button" variant="outline" onClick={() => { setInputValue(''); setSearchQuery(''); }}>Clear</Button>
          )}
        </form>
      </div>

      {/* State filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {indianStates.map(s => (
          <button key={s} onClick={() => setStateFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${stateFilter === s ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}>
            {s === '' ? 'All States' : s}
          </button>
        ))}
      </div>

      {isLoading && <LoadingSpinner text="Loading laboratories…" />}
      {error && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !error && labs.length === 0 && (
        <EmptyState title="No laboratories found" description="Try a different search term or state filter." />
      )}

      {!isLoading && labs.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground mb-4">{labs.length} laborator{labs.length !== 1 ? 'ies' : 'y'} found</p>
          <div className="grid gap-5">
            {labs.map(lab => (
              <Card key={lab.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="rounded-xl bg-teal-50 p-3 flex-shrink-0">
                      <Building2 className="h-7 w-7 text-teal-700" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-navy-900">{lab.name}</h3>
                        {lab.isVerified
                          ? <Badge variant="success">Verified</Badge>
                          : <Badge variant="warning">Unconfirmed</Badge>}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{lab.address}, {lab.city}, {lab.state}{lab.pincode ? ` – ${lab.pincode}` : ''}</span>
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs mb-3">
                        {lab.phone && (
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Phone className="h-3 w-3" />{lab.phone}
                          </span>
                        )}
                        {lab.website && (
                          <a href={lab.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-primary hover:underline">
                            <Globe className="h-3 w-3" />Website
                          </a>
                        )}
                        {lab.recognitionBody && (
                          <span className="text-muted-foreground">Recognition: {lab.recognitionBody}</span>
                        )}
                      </div>
                      {lab.capabilities && lab.capabilities.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                            <FlaskConical className="h-3 w-3" /> Testing Capabilities
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {lab.capabilities.map((cap, i) => (
                              <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded">{cap}</span>
                            ))}
                          </div>
                        </div>
                      )}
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
