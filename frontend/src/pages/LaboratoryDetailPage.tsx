import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Building2, MapPin, Phone, Globe, ExternalLink, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LoadingSpinner } from '@/components/shared/LoadingSpinner';
import { ErrorState } from '@/components/shared/ErrorState';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { useLaboratory } from '@/hooks/useLaboratories';

export default function LaboratoryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error, refetch } = useLaboratory(id!);

  if (isLoading) return <LoadingSpinner text="Loading laboratory details…" className="py-24" />;
  if (error || !data?.data) return <ErrorState onRetry={() => refetch()} />;

  const lab = data.data;
  const capabilities: string[] = Array.isArray(lab.capabilities) ? lab.capabilities : [];

  return (
    <div className="container max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <Link to="/laboratories">
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to Laboratories
        </Button>
      </Link>

      <DemoDisclaimer />

      <div className="mt-6 flex flex-col md:flex-row md:items-start gap-4 mb-6">
        <div className="rounded-xl bg-teal-50 p-4 flex-shrink-0">
          <Building2 className="h-10 w-10 text-teal-700" />
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            {lab.isVerified
              ? <Badge variant="success">Verified</Badge>
              : <Badge variant="warning">Unconfirmed – verify at BIS portal</Badge>}
          </div>
          <h1 className="text-2xl font-bold text-navy-900 mb-1">{lab.name}</h1>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <MapPin className="h-4 w-4" />
            <span>{lab.address}, {lab.city}, {lab.state}{lab.pincode ? ` – ${lab.pincode}` : ''}</span>
          </div>
        </div>
      </div>

      <Card className="mb-5">
        <CardContent className="p-5">
          <h2 className="font-semibold mb-3">Contact Details</h2>
          <div className="grid gap-2 text-sm">
            {lab.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{lab.phone}</span>
              </div>
            )}
            {lab.website && (
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <a href={lab.website} target="_blank" rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-1">
                  {lab.website} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
            {lab.recognitionBody && (
              <div className="text-muted-foreground">
                Recognition: <span className="text-foreground font-medium">{lab.recognitionBody}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {capabilities.length > 0 && (
        <Card className="mb-5">
          <CardContent className="p-5">
            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-purple-600" /> Testing Capabilities
            </h2>
            <div className="flex flex-wrap gap-2">
              {capabilities.map((cap, i) => (
                <span key={i} className="text-sm bg-slate-100 text-slate-700 px-3 py-1 rounded-full">{cap}</span>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {lab.officialUrl && (
        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800">
          <strong>Important:</strong> Always verify laboratory recognition status directly at the official BIS portal before engaging for testing.
          <div className="mt-2">
            <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-blue-700 font-medium underline underline-offset-2 hover:text-blue-900">
              Verify at BIS Portal <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
