import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, Package, Search, Tag } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { GeminiDisclaimer } from '@/components/shared/GeminiDisclaimer';
import { GeminiConfidenceBadge } from '@/components/shared/GeminiConfidenceBadge';
import { useProducts, useProductSearch, useCategories } from '@/hooks/useProducts';

function ProductCardSkeleton() {
  return (
    <Card className="h-full overflow-hidden">
      <CardContent className="p-5">
        <div className="mb-5 flex items-start justify-between">
          <Skeleton className="h-12 w-12 rounded-2xl" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
        <Skeleton className="mb-2 h-5 w-3/4" />
        <Skeleton className="mb-2 h-4 w-full" />
        <Skeleton className="mb-5 h-4 w-2/3" />
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </CardContent>
    </Card>
  );
}

function ProductResultsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" aria-label="Loading products">
      {Array.from({ length: 6 }, (_, index) => <ProductCardSkeleton key={index} />)}
    </div>
  );
}

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState(searchParams.get('q') ?? '');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') ?? '');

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

  function clearSearchAndFilters() {
    setSelectedCategory('');
    setSearchQuery('');
    setInputValue('');
    setSearchParams({});
  }

  const products = isSearching ? (searchData?.data ?? []) : (listData?.data ?? []);
  const isLoading = isSearching ? searchLoading : listLoading;
  const error = isSearching ? searchError : listError;
  const refetch = isSearching ? searchRefetch : listRefetch;
  const isGeminiSearch = searchData?.meta?.source === 'gemini';

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="mb-5">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-saffron-700 dark:text-saffron-300">
          Product directory
        </p>
        <h1 className="mb-1 text-3xl font-bold text-navy-900 dark:text-white">Product Search</h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Find applicable IS standards and BIS certification requirements for Indian products.
        </p>
      </div>

      <div className="mb-6">
        {isGeminiSearch ? <GeminiDisclaimer /> : <DemoDisclaimer />}
      </div>

      <div className="sticky top-16 z-30 -mx-4 mb-7 border-y border-border/80 bg-background/95 px-4 py-3 shadow-sm backdrop-blur-xl sm:rounded-2xl sm:border sm:py-4">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              placeholder="Search a product or ask a question…"
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              className="h-11 rounded-xl bg-card pl-10"
              aria-label="Search products"
            />
          </div>
          <Button type="submit" className="h-11 shrink-0 px-4 sm:px-6">
            <Search className="mr-2 h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <span className="sm:hidden">Go</span>
          </Button>
          {(inputValue || searchQuery) && (
            <Button
              type="button"
              variant="outline"
              className="h-11 shrink-0 px-3 sm:px-4"
              onClick={clearSearchAndFilters}
            >
              Clear
            </Button>
          )}
        </form>

        <div className="mt-3 flex items-center gap-2">
          <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            Categories
          </span>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by product category">
            <button
              type="button"
              onClick={() => handleCategoryFilter('')}
              aria-pressed={!selectedCategory && !searchQuery}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                !selectedCategory && !searchQuery
                  ? 'border-navy-800 bg-navy-800 text-white'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              All Products
            </button>
            {categoriesData?.data?.map(category => {
              const isSelected = selectedCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => handleCategoryFilter(category.slug)}
                  aria-pressed={isSelected}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                    isSelected
                      ? 'border-navy-800 bg-navy-800 text-white'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="space-y-3">
          <p className="sr-only" aria-live="polite">{isSearching ? 'Asking Gemini for product information…' : 'Loading products…'}</p>
          <ProductResultsSkeleton />
        </div>
      )}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && (
        <>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              {isSearching
                ? `${products.length} result${products.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `${products.length} product${products.length !== 1 ? 's' : ''}${selectedCategory ? ' in this category' : ''}`}
            </p>
            {isSearching && (
              <span className="text-xs text-muted-foreground">Search results</span>
            )}
          </div>

          {products.length === 0 ? (
            <EmptyState
              title={isGeminiSearch ? 'No product identified' : 'No products found'}
              description={isGeminiSearch
                ? 'Gemini could not identify a matching product. Try describing the product in different words.'
                : searchQuery ? `No results for "${searchQuery}". Try a different search term.` : 'No products in this category yet.'}
              actionLabel={searchQuery || selectedCategory ? 'Clear search and filters' : undefined}
              onAction={searchQuery || selectedCategory ? clearSearchAndFilters : undefined}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {products.map(product => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group rounded-2xl transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 motion-reduce:transition-none"
                >
                  <Card className="h-full border-border/80 transition-colors duration-200 group-hover:border-primary/30">
                    <CardContent className="flex h-full flex-col p-5">
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-indigo-600 text-white shadow-sm">
                            <Package className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="line-clamp-2 text-xs font-medium text-muted-foreground">
                            {product.category?.name ?? 'Uncategorized'}
                          </span>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <VerificationBadge status={product.verificationStatus} />
                          {isGeminiSearch && <GeminiConfidenceBadge confidence={product.aiConfidence} />}
                        </div>
                      </div>

                      <h2 className="mb-2 font-display text-lg font-bold leading-snug text-navy-900 transition-colors group-hover:text-primary dark:text-white">
                        {product.name}
                      </h2>
                      <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {product.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {product.standards?.length ? (
                          <>
                            {product.standards.slice(0, 2).map(productStandard => (
                              <Badge
                                key={productStandard.id}
                                variant="outline"
                                className="border-saffron-200 bg-saffron-50 text-saffron-800 dark:border-saffron-800 dark:bg-saffron-950/40 dark:text-saffron-200"
                              >
                                {productStandard.standard?.isNumber ?? 'IS standard'}
                              </Badge>
                            ))}
                            {product.standards.length > 2 && (
                              <span className="text-xs text-muted-foreground">+{product.standards.length - 2} more</span>
                            )}
                          </>
                        ) : (
                          <Badge variant="outline" className="text-muted-foreground">No IS number linked</Badge>
                        )}
                        <ArrowRight className="ml-auto h-4 w-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
