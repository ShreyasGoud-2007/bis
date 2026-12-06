import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileCheck,
  FlaskConical,
  Package,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmptyState } from '@/components/shared/EmptyState';
import { ErrorState } from '@/components/shared/ErrorState';
import { getApiErrorMessage } from '@/services/api';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { GeminiDisclaimer } from '@/components/shared/GeminiDisclaimer';
import { GeminiConfidenceBadge } from '@/components/shared/GeminiConfidenceBadge';
import { useProduct } from '@/hooks/useProducts';

function ApplicabilityBadge({ value }: { value: string }) {
  if (value === 'MANDATORY') return <Badge variant="mandatory">Mandatory</Badge>;
  if (value === 'VOLUNTARY') return <Badge variant="voluntary">Voluntary</Badge>;
  if (value === 'NOT_APPLICABLE') return <Badge variant="secondary">Not Applicable</Badge>;
  return <Badge variant="warning">Unverified</Badge>;
}

function schemeLabel(scheme: string) {
  const labels: Record<string, string> = {
    ISI_MARK: 'ISI Mark',
    CRS: 'CRS',
    FMCS: 'FMCS',
    ECO_MARK: 'Eco Mark',
    HALLMARK: 'Hallmark',
    OTHER: 'Other',
  };
  return labels[scheme] ?? scheme;
}

function ProductDetailSkeleton() {
  return (
    <div className="container mx-auto max-w-5xl space-y-6 px-4 py-8" aria-label="Loading product details">
      <Card className="overflow-hidden">
        <CardContent className="space-y-5 p-6 sm:p-8">
          <Skeleton className="h-5 w-36" />
          <div className="flex items-start gap-4">
            <Skeleton className="h-16 w-16 shrink-0 rounded-2xl" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-7 w-2/3" />
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-4 w-full max-w-2xl" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
          </div>
        </CardContent>
      </Card>
      <Skeleton className="h-10 w-full max-w-xl rounded-xl" />
      <Card>
        <CardContent className="space-y-4 p-6">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </CardContent>
      </Card>
    </div>
  );
}

function TabCount({ children }: { children: number }) {
  return (
    <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold leading-none text-slate-600 dark:bg-slate-700 dark:text-slate-200">
      {children}
    </span>
  );
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useProduct(id!);

  if (isLoading) return <ProductDetailSkeleton />;
  if (error || !data?.data) return <ErrorState message={getApiErrorMessage(error)} onRetry={() => refetch()} />;

  const product = data.data;
  const isGeminiProduct = product.dataSource?.id === 'gemini';
  const standards = product.standards ?? [];
  const certifications = product.certifications ?? [];
  const testingRequirements = product.testingRequirements ?? [];
  const documents = product.documents ?? [];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 animate-fade-in">
      <div className="mb-6">
        {isGeminiProduct ? <GeminiDisclaimer /> : <DemoDisclaimer />}
      </div>

      <Card className="mb-7 overflow-hidden border-border/80 shadow-md">
        <CardContent className="p-5 sm:p-7">
          <Link
            to="/products"
            className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-medium text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Products
          </Link>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-800 to-indigo-600 text-white shadow-md">
              <Package className="h-8 w-8" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                  <Tag className="mr-1 h-3 w-3" aria-hidden="true" />
                  {product.category?.name ?? 'Uncategorized'}
                </Badge>
                <VerificationBadge status={product.verificationStatus} />
                {isGeminiProduct && <GeminiConfidenceBadge confidence={product.aiConfidence} />}
              </div>
              <h1 className="mb-2 font-display text-2xl font-bold leading-tight text-navy-900 dark:text-white sm:text-3xl">
                {product.name}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {product.description}
              </p>
              {product.hsCode && (
                <p className="mt-3 text-xs text-muted-foreground">
                  HS Code: <span className="font-mono font-semibold text-foreground">{product.hsCode}</span>
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="standards">
        <TabsList className="mb-6 flex h-auto w-full flex-wrap justify-start gap-1 rounded-2xl p-1 sm:w-auto">
          <TabsTrigger value="standards" className="px-2.5 text-xs sm:px-3 sm:text-sm">
            Standards <TabCount>{standards.length}</TabCount>
          </TabsTrigger>
          <TabsTrigger value="certification" className="px-2.5 text-xs sm:px-3 sm:text-sm">
            Certification <TabCount>{certifications.length}</TabCount>
          </TabsTrigger>
          <TabsTrigger value="testing" className="px-2.5 text-xs sm:px-3 sm:text-sm">
            Testing <TabCount>{testingRequirements.length}</TabCount>
          </TabsTrigger>
          <TabsTrigger value="documents" className="px-2.5 text-xs sm:px-3 sm:text-sm">
            Documents <TabCount>{documents.length}</TabCount>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="standards" className="mt-0">
          {standards.length === 0 ? (
            <EmptyState title="No standards linked yet" description="There are no standards linked to this product at the moment." />
          ) : (
            <div className="grid gap-4">
              {standards.map(productStandard => (
                <Card key={productStandard.id} className="border-border/80">
                  <CardContent className="p-5 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-saffron-50 px-3 py-1.5 font-mono text-lg font-bold text-saffron-800 dark:bg-saffron-950/40 dark:text-saffron-200">
                        {productStandard.standard?.isNumber}
                      </span>
                      {productStandard.isPrimary && <Badge variant="navy">Primary</Badge>}
                      {productStandard.standard && (
                        <VerificationBadge status={productStandard.standard.verificationStatus} />
                      )}
                    </div>
                    <h2 className="mb-1 font-display text-lg font-bold text-foreground">
                      {productStandard.standard?.title}
                    </h2>
                    <p className="mb-2 text-sm text-muted-foreground">{productStandard.standard?.scope}</p>
                    <p className="text-sm leading-relaxed">{productStandard.standard?.description}</p>
                    {productStandard.standard?.sourceUrl && (
                      <a
                        href={productStandard.standard.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                      >
                        Official Reference <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="certification" className="mt-0">
          {certifications.length === 0 ? (
            <EmptyState title="No certification details available" description="Certification information has not been added for this product." />
          ) : (
            <div className="grid gap-4">
              {certifications.map(certification => {
                const isMandatory = certification.applicability === 'MANDATORY';
                const isVoluntary = certification.applicability === 'VOLUNTARY';
                const highlight = isMandatory
                  ? 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/20'
                  : isVoluntary
                    ? 'border-blue-200 bg-blue-50/60 dark:border-blue-900 dark:bg-blue-950/20'
                    : 'border-border bg-card';

                return (
                  <Card key={certification.id} className={`overflow-hidden ${highlight}`}>
                    <CardContent className="p-5 sm:p-6">
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <div className="mr-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-navy-700 shadow-sm dark:bg-slate-800 dark:text-slate-100">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <h2 className="font-display text-lg font-bold text-foreground">
                          {schemeLabel(certification.scheme)}
                        </h2>
                        <ApplicabilityBadge value={certification.applicability} />
                        <VerificationBadge status={certification.verificationStatus} />
                      </div>

                      {isMandatory && (
                        <div className="mb-4 rounded-xl border border-amber-200 bg-white/70 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-slate-900/60 dark:text-amber-100">
                          Certification is marked mandatory for this product. Confirm applicability with the official BIS portal.
                        </div>
                      )}

                      {certification.applicationProcess && (
                        <div className="mb-4">
                          <h3 className="mb-1 text-sm font-semibold">Application Process</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{certification.applicationProcess}</p>
                        </div>
                      )}
                      {certification.inspectionDetails && (
                        <div className="mb-4">
                          <h3 className="mb-1 text-sm font-semibold">Inspection Details</h3>
                          <p className="text-sm leading-relaxed text-muted-foreground">{certification.inspectionDetails}</p>
                        </div>
                      )}
                      {certification.officialUrl && (
                        <a
                          href={certification.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                        >
                          Apply at BIS Portal <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {certification.notes && (
                        <p className="mt-3 text-xs italic text-muted-foreground">{certification.notes}</p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="testing" className="mt-0">
          {testingRequirements.length === 0 ? (
            <EmptyState title="No testing information available" description="Testing requirements have not been added for this product." />
          ) : (
            <ol className="space-y-4">
              {testingRequirements.map((requirement, index) => {
                const laboratories = requirement.laboratories?.filter(link => link.laboratory) ?? [];
                return (
                  <li key={requirement.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3 sm:gap-4">
                    <span className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 font-display text-sm font-bold text-white shadow-sm">
                      {index + 1}
                    </span>
                    <Card className="min-w-0 border-border/80">
                      <CardContent className="p-4 sm:p-5">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <FlaskConical className="h-4 w-4 text-purple-600 dark:text-purple-300" aria-hidden="true" />
                          <h2 className="font-display font-bold text-foreground">{requirement.testName}</h2>
                          {requirement.isMandatory && <Badge variant="mandatory">Mandatory</Badge>}
                          <VerificationBadge status={requirement.verificationStatus} />
                        </div>
                        <p className="mb-2 text-sm leading-relaxed text-muted-foreground">{requirement.testDescription}</p>
                        {requirement.standardReference && (
                          <p className="text-xs text-muted-foreground">
                            Reference: <span className="font-mono font-semibold text-foreground">{requirement.standardReference}</span>
                          </p>
                        )}

                        {laboratories.length > 0 && (
                          <div className="mt-4">
                            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                              Recognized Labs
                            </h3>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {laboratories.map(({ id: linkId, laboratory }) => laboratory && (
                                <Link
                                  key={linkId}
                                  to={`/laboratories/${laboratory.id}`}
                                  className="flex min-w-0 items-start gap-3 rounded-xl border border-border/80 bg-background/70 p-3 transition-colors hover:border-primary/40 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300">
                                    <Building2 className="h-4 w-4" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold leading-snug text-foreground">{laboratory.name}</span>
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                      {[laboratory.city, laboratory.state].filter(Boolean).join(', ')}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ol>
          )}
        </TabsContent>

        <TabsContent value="documents" className="mt-0">
          {documents.length === 0 ? (
            <EmptyState title="No document checklist available" description="There are no documents linked to this product yet." />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {documents.map(productDocument => (
                <Card key={productDocument.id} className="border-border/80">
                  <CardContent className="flex h-full items-start gap-3 p-4">
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      productDocument.isRequired
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      {productDocument.isRequired
                        ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        : <Circle className="h-5 w-5" aria-hidden="true" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-semibold text-foreground">{productDocument.document.name}</h2>
                        <Badge variant={productDocument.isRequired ? 'default' : 'secondary'} className="text-[10px]">
                          {productDocument.isRequired ? 'Required' : 'Optional'}
                        </Badge>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">{productDocument.document.description}</p>
                    </div>
                    {productDocument.isRequired && <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />}
                    {!productDocument.isRequired && <FileCheck className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
