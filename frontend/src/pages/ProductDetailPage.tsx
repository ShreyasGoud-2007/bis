import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, ExternalLink, FileCheck, FlaskConical, Award, Building2, Tag, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { ErrorState } from '@/components/shared/ErrorState';
import { VerificationBadge } from '@/components/shared/VerificationBadge';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useProduct } from '@/hooks/useProducts';

function ApplicabilityBadge({ value }: { value: string }) {
  if (value === 'MANDATORY') return <Badge variant="mandatory">Mandatory</Badge>;
  if (value === 'VOLUNTARY') return <Badge variant="voluntary">Voluntary</Badge>;
  if (value === 'NOT_APPLICABLE') return <Badge variant="secondary">Not Applicable</Badge>;
  return <Badge variant="warning">Unverified</Badge>;
}

function schemeLabel(s: string) {
  const map: Record<string, string> = { ISI_MARK: 'ISI Mark', CRS: 'CRS', FMCS: 'FMCS', ECO_MARK: 'Eco Mark', HALLMARK: 'Hallmark', OTHER: 'Other' };
  return map[s] ?? s;
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useProduct(id!);

  if (isLoading) return <LoadingSpinner text="Loading product details…" className="py-24" />;
  if (error || !data?.data) return <ErrorState onRetry={() => refetch()} />;

  const product = data.data;

  return (
    <div className="container max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <Link to="/products">
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Button>
      </Link>

      <DemoDisclaimer />

      {/* Header */}
      <div className="mt-6 mb-6 flex flex-col md:flex-row md:items-start gap-4">
        <div className="rounded-xl bg-navy-50 p-4 flex-shrink-0">
          <Package className="h-10 w-10 text-navy-700" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge variant="outline" className="text-xs">
              <Tag className="h-3 w-3 mr-1" />{product.category?.name}
            </Badge>
            <VerificationBadge status={product.verificationStatus} />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">{product.name}</h1>
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          {product.hsCode && (
            <p className="text-xs text-muted-foreground mt-2">HS Code: <span className="font-mono">{product.hsCode}</span></p>
          )}
        </div>
      </div>

      <Separator className="my-6" />

      <Tabs defaultValue="standards">
        <TabsList className="mb-6 flex-wrap h-auto gap-1">
          <TabsTrigger value="standards">Standards ({product.standards?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="certification">Certification</TabsTrigger>
          <TabsTrigger value="testing">Testing ({product.testingRequirements?.length ?? 0})</TabsTrigger>
          <TabsTrigger value="documents">Documents ({product.documents?.length ?? 0})</TabsTrigger>
        </TabsList>

        {/* Standards tab */}
        <TabsContent value="standards">
          {(!product.standards || product.standards.length === 0) ? (
            <p className="text-muted-foreground text-sm">No standards linked yet.</p>
          ) : (
            <div className="grid gap-4">
              {product.standards.map(ps => (
                <Card key={ps.id}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono font-bold text-navy-800 text-lg">{ps.standard?.isNumber}</span>
                      {ps.isPrimary && <Badge variant="navy" className="text-xs">Primary</Badge>}
                      {ps.standard && <VerificationBadge status={ps.standard.verificationStatus} />}
                    </div>
                    <h3 className="font-semibold mb-1">{ps.standard?.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{ps.standard?.scope}</p>
                    <p className="text-sm">{ps.standard?.description}</p>
                    {ps.standard?.sourceUrl && (
                      <a href={ps.standard.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline">
                        Official Reference <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Certification tab */}
        <TabsContent value="certification">
          {(!product.certifications || product.certifications.length === 0) ? (
            <p className="text-muted-foreground text-sm">No certification information available.</p>
          ) : (
            <div className="grid gap-4">
              {product.certifications.map(cert => (
                <Card key={cert.id}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <Award className="h-5 w-5 text-navy-700" />
                      <span className="font-semibold">{schemeLabel(cert.scheme)}</span>
                      <ApplicabilityBadge value={cert.applicability} />
                      <VerificationBadge status={cert.verificationStatus} />
                    </div>
                    {cert.applicability === 'MANDATORY' && (
                      <div className="rounded-md bg-red-50 border border-red-100 p-3 mb-3 flex gap-2 text-sm text-red-800">
                        <AlertTriangle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                        <span>Certification appears mandatory for this product. Verify at the official BIS portal.</span>
                      </div>
                    )}
                    {cert.applicationProcess && (
                      <div className="mb-3">
                        <h4 className="text-sm font-semibold mb-1">Application Process</h4>
                        <p className="text-sm text-muted-foreground">{cert.applicationProcess}</p>
                      </div>
                    )}
                    {cert.inspectionDetails && (
                      <div className="mb-3">
                        <h4 className="text-sm font-semibold mb-1">Inspection Details</h4>
                        <p className="text-sm text-muted-foreground">{cert.inspectionDetails}</p>
                      </div>
                    )}
                    {cert.officialUrl && (
                      <a href={cert.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline">
                        Apply at BIS Portal <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {cert.notes && <p className="mt-2 text-xs text-orange-600 italic">{cert.notes}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Testing tab */}
        <TabsContent value="testing">
          {(!product.testingRequirements || product.testingRequirements.length === 0) ? (
            <p className="text-muted-foreground text-sm">No testing information available.</p>
          ) : (
            <div className="grid gap-4">
              {product.testingRequirements.map(req => (
                <Card key={req.id}>
                  <CardContent className="p-5">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <FlaskConical className="h-4 w-4 text-purple-600" />
                      <span className="font-semibold">{req.testName}</span>
                      {req.isMandatory && <Badge variant="mandatory">Mandatory</Badge>}
                      <VerificationBadge status={req.verificationStatus} />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{req.testDescription}</p>
                    {req.standardReference && (
                      <p className="text-xs"><span className="font-medium">Reference:</span> {req.standardReference}</p>
                    )}
                    {req.laboratories && req.laboratories.length > 0 && (
                      <div className="mt-3">
                        <p className="text-xs font-medium mb-1">Recognized Labs:</p>
                        <div className="flex flex-wrap gap-1">
                          {req.laboratories.map(lt => (
                            lt.laboratory && (
                              <Link key={lt.id} to={`/laboratories/${lt.laboratory.id}`}>
                                <Badge variant="outline" className="text-xs hover:bg-accent cursor-pointer">
                                  <Building2 className="h-3 w-3 mr-1" />{lt.laboratory.name}
                                </Badge>
                              </Link>
                            )
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Documents tab */}
        <TabsContent value="documents">
          {(!product.documents || product.documents.length === 0) ? (
            <p className="text-muted-foreground text-sm">No document information available.</p>
          ) : (
            <div className="grid gap-3">
              {product.documents.map(pd => (
                <div key={pd.id} className="flex items-start gap-3 rounded-lg border p-4">
                  <FileCheck className={`h-5 w-5 mt-0.5 flex-shrink-0 ${pd.isRequired ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-medium text-sm">{pd.document.name}</span>
                      <Badge variant={pd.isRequired ? 'default' : 'secondary'} className="text-xs">
                        {pd.isRequired ? 'Required' : 'Optional'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{pd.document.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
