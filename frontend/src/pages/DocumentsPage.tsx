import { useState, useEffect } from 'react';
import { FileCheck, RotateCcw, CheckSquare, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/shared/PageHeader';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useDocuments } from '@/hooks/useDocuments';

const categoryLabels: Record<string, string> = {
  IDENTITY: 'Identity Documents',
  BUSINESS: 'Business Registration',
  TECHNICAL: 'Technical Documents',
  TESTING: 'Testing Reports',
  FACILITY: 'Facility Documents',
  OTHER: 'Other Documents',
};

export default function DocumentsPage() {
  const { data, isLoading, error, refetch } = useDocuments({ limit: 100 });
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const documents = data?.data ?? [];

  useEffect(() => {
    if (documents.length > 0) {
      setChecked(previous => {
        const next: Record<string, boolean> = {};
        documents.forEach(d => { next[d.id] = previous[d.id] ?? false; });
        return next;
      });
    }
  }, [data]);

  function toggle(id: string) {
    setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function resetAll() {
    const reset: Record<string, boolean> = {};
    documents.forEach(d => { reset[d.id] = false; });
    setChecked(reset);
  }

  const totalChecked = Object.values(checked).filter(Boolean).length;
  const progress = documents.length > 0 ? Math.round((totalChecked / documents.length) * 100) : 0;

  // Group by category
  const grouped = documents.reduce<Record<string, typeof documents>>((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {});

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 animate-fade-in">
      <PageHeader
        title="Document Checklist"
        description="Track required documents for BIS certification applications."
      />

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="mb-6 rounded-2xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-900 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-100">
        <strong>Note:</strong> Actual document requirements depend on the specific certification scheme (ISI Mark, CRS, FMCS, etc.) and product category. This checklist is a general guide only. Refer to <a href="https://www.services.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">services.bis.gov.in</a> for scheme-specific requirements.
      </div>

      {isLoading && <PageSkeleton count={4} />}
      {error && <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />}
      {!isLoading && !error && documents.length === 0 && (
        <EmptyState title="No documents available" description="The checklist will appear here when document requirements are available." />
      )}

      {!isLoading && !error && documents.length > 0 && (
        <>
          <Card className="mb-6 border-border/80">
            <CardContent className="p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 id="document-progress-label" className="font-display font-semibold text-navy-900 dark:text-white">Your Progress</h2>
                  <p className="text-sm text-muted-foreground">{totalChecked} of {documents.length} documents checked</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-primary sm:text-2xl">{progress}%</span>
                  <Button variant="outline" size="sm" onClick={resetAll} className="gap-2">
                    <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
                  </Button>
                </div>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-labelledby="document-progress-label"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-valuetext={`${totalChecked} of ${documents.length} documents checked`}
              >
                <div
                  className="h-full bg-primary transition-all duration-500 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </CardContent>
          </Card>

          {/* Document groups */}
          {Object.entries(grouped).map(([category, docs]) => (
            <div key={category} className="mb-6">
              <h2 className="mb-3 flex items-center gap-2 font-display font-semibold text-navy-900 dark:text-white">
                <FileCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                {categoryLabels[category] ?? category}
                <span className="text-xs font-normal text-muted-foreground">
                  ({docs.filter(d => checked[d.id]).length}/{docs.length})
                </span>
              </h2>
              <div className="grid gap-2">
                {docs.map(doc => (
                  <button
                    key={doc.id}
                    onClick={() => toggle(doc.id)}
                    type="button"
                    aria-pressed={Boolean(checked[doc.id])}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${checked[doc.id] ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40' : 'border-border bg-card hover:bg-muted/70'}`}
                  >
                    {checked[doc.id]
                      ? <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                      : <Square className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className={`text-sm font-medium ${checked[doc.id] ? 'text-emerald-800 line-through dark:text-emerald-200' : 'text-foreground'}`}>
                          {doc.name}
                        </span>
                        <Badge variant={doc.isRequired ? 'default' : 'secondary'} className="text-xs">
                          {doc.isRequired ? 'Required' : 'Optional'}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{doc.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}
