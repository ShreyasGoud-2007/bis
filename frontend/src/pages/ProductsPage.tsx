import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, Package, ChevronRight, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useProducts, useProductSearch, useCategories } from '@/hooks/useProducts';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') ?? '');
  const navigate = useNavigate();

  const isSearching = searchQuery.length >= 2;
  const { data: searchData, isLoading: searchLoading, error: searchError, refetch: searchRefetch } = useProductSearch(searchQuery);
  const { data: listData, isLoading: listLoading, error: listError, refetch: listRefetch } = useProducts({
    page: 1, limit: 20, category: selectedCategory || undefined,
  });
  const { data: categoriesData } = useCategories();

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setInputValue(q);
    setSearchQuery(q);
  }, [searchParams]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearchQuery(inputValue.trim());
    setSearchParams(inputValue.trim() ? { q: inputValue.trim() } : {});
  }

  function handleCategoryFilter(slug: string) {
    setSelectedCategory(slug);
    setSearchQuery('');
    setInputValue('');
    setSearchParams(slug ? { category: slug } : {});
  }

  const products = isSearching ? (searchData?.data ?? []) : (listData?.data ?? []);
  const isLoading = isSearching ? searchLoading : listLoading;
  const error = isSearching ? searchError : listError;
  const refetch = isSearching ? searchRefetch : listRefetch;

  return (
    <div className="container max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">Product Search</h1>
        <p className="text-muted-foreground">Find applicable IS standards and BIS certification requirements for Indian products.</p>
      </div>

      <div className="mb-6">
        <DemoDisclaimer />
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <form onSubmit={handleSearch} className="flex gap-2 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by product name, IS number, or category…"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button type="submit">Search</Button>
          {(inputValue || searchQuery) && (
            <Button type="button" variant="outline" onClick={() => { setInputValue(''); setSearchQuery(''); setSearchParams({}); }}>
              Clear
            </Button>
          )}
        </form>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => handleCategoryFilter('')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${!selectedCategory && !searchQuery ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}
        >
          All Products
        </button>
        {categoriesData?.data?.map(cat => (
          <button
            key={cat.slug}
            onClick={() => handleCategoryFilter(cat.slug)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${selectedCategory === cat.slug ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-gray-600 border-gray-200 hover:border-navy-400'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Results */}
      {isLoading && <LoadingSpinner text="Searching products…" />}
      {error && <ErrorState onRetry={() => refetch()} />}
      {!isLoading && !error && products.length === 0 && (
        <EmptyState
          title="No products found"
          description={searchQuery ? `No results for "${searchQuery}". Try a different search term.` : 'No products in this category yet.'}
        />
      )}

      {!isLoading && products.length > 0 && (
        <>
          <p className="text-sm text-muted-foreground mb-4">
            {isSearching ? `${products.length} result${products.length !== 1 ? 's' : ''} for "${searchQuery}"` : `${products.length} product${products.length !== 1 ? 's' : ''}${selectedCategory ? ' in this category' : ''}`}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map(product => (
              <Link key={product.id} to={`/products/${product.id}`}>
                <Card className="h-full hover:shadow-md transition-shadow hover:border-primary/30 group">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="rounded-lg bg-navy-50 p-2">
                        <Package className="h-5 w-5 text-navy-700" />
                      </div>
                      <VerificationBadge status={product.verificationStatus} />
                    </div>
                    <h3 className="font-semibold text-navy-900 mb-1 group-hover:text-primary transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        <Tag className="h-3 w-3 mr-1" />
                        {product.category?.name}
                      </Badge>
                      {product.standards && product.standards.length > 0 && (
                        <span className="text-xs text-muted-foreground">
                          {product.standards.length} standard{product.standards.length !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    {product.standards && product.standards.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {product.standards.slice(0, 3).map(ps => (
                          <span key={ps.id} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                            {ps.standard?.isNumber}
                          </span>
                        ))}
                        {product.standards.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{product.standards.length - 3} more</span>
                        )}
                      </div>
                    )}
                    <div className="mt-3 flex items-center gap-1 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details <ChevronRight className="h-3 w-3" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
