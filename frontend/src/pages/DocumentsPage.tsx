import { useState, useEffect } from 'react';
import { FileCheck, RotateCcw, CheckSquare, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { ErrorState } from '@/components/shared/ErrorState';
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
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy-900 mb-1">Document Checklist</h1>
        <p className="text-muted-foreground">Track required documents for BIS certification applications.</p>
      </div>

      <div className="mb-6"><DemoDisclaimer /></div>

      <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 mb-6 text-sm text-blue-800">
        <strong>Note:</strong> Actual document requirements depend on the specific certification scheme (ISI Mark, CRS, FMCS, etc.) and product category. This checklist is a general guide only. Refer to <a href="https://www.services.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="underline">services.bis.gov.in</a> for scheme-specific requirements.
      </div>

      {isLoading && <LoadingSpinner text="Loading document checklist…" />}
      {error && <ErrorState onRetry={() => refetch()} />}

      {!isLoading && !error && documents.length > 0 && (
        <>
          {/* Progress bar */}
          <Card className="mb-6">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="font-semibold text-navy-900">Your Progress</h2>
                  <p className="text-sm text-muted-foreground">{totalChecked} of {documents.length} documents checked</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">{progress}%</span>
                  <Button variant="outline" size="sm" onClick={resetAll} className="gap-2">
                    <RotateCcw className="h-4 w-4" /> Reset
                  </Button>
                </div>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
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
              <h2 className="font-semibold text-navy-800 mb-3 flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-primary" />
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
                    className={`w-full text-left rounded-lg border p-4 flex items-start gap-3 transition-colors ${checked[doc.id] ? 'bg-green-50 border-green-200' : 'bg-white hover:bg-gray-50 border-gray-200'}`}
                  >
                    {checked[doc.id]
                      ? <CheckSquare className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      : <Square className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className={`font-medium text-sm ${checked[doc.id] ? 'line-through text-green-700' : ''}`}>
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
