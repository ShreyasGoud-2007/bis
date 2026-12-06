import { Shield, Target, Users, Zap, ExternalLink, CheckCircle2, BookOpen, FlaskConical, Building2, FileCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';
import { PageHeader } from '@/components/shared/PageHeader';

const features = [
  { icon: BookOpen, title: 'Standards Database', description: 'Browse IS numbers, their scope, applicable products, and official references.' },
  { icon: FlaskConical, title: 'Testing Guidance', description: 'Understand what testing a product needs to undergo for BIS certification.' },
  { icon: Shield, title: 'Certification Pathways', description: 'Navigate ISI Mark, CRS, FMCS, and other BIS certification schemes.' },
  { icon: FileCheck, title: 'Document Checklist', description: 'Interactive checklist to track required documents for BIS applications.' },
  { icon: Building2, title: 'Laboratory Finder', description: 'Find testing laboratories that conduct BIS-related product testing.' },
  { icon: Zap, title: 'Instant Search', description: 'Find relevant standards and compliance information within seconds.' },
];

const targetUsers = [
  'Manufacturers seeking ISI Mark or CRS certification',
  'MSMEs and startups entering regulated product markets',
  'Importers and traders needing compliance guidance',
  'Industry consultants and compliance advisors',
  'Students and researchers studying Indian standards',
  'Consumers wanting to understand BIS marks',
];

export default function AboutPage() {
  return (
    <div className="animate-fade-in">
      <PageHeader
        variant="hero"
        eyebrow="About BISConnect"
        title="Simplifying BIS Compliance for Indian Industry"
        description="BISConnect is a centralized compliance assistance system that helps manufacturers, MSMEs, importers, and startups navigate the Indian Standards ecosystem."
      />

      <div className="container max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8"><DemoDisclaimer /></div>

        {/* Problem statement */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" /> The Problem We Address
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2 text-navy-800">Fragmented Information</h3>
                <p className="text-sm text-muted-foreground">BIS compliance information is spread across multiple government portals, IS documents, and regulatory notifications. For a manufacturer, identifying which IS numbers apply to their product requires significant manual effort.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2 text-navy-800">Complex Certification Landscape</h3>
                <p className="text-sm text-muted-foreground">Multiple certification schemes (ISI Mark, CRS, FMCS, Hallmark, Eco Mark) with different requirements, documents, and processes. MSMEs and first-time applicants often lack a starting point.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2 text-navy-800">Laboratory Discovery</h3>
                <p className="text-sm text-muted-foreground">Finding BIS-recognized testing laboratories for specific product categories is not straightforward. Manufacturers waste time searching for the right laboratory for their product.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-2 text-navy-800">Documentation Complexity</h3>
                <p className="text-sm text-muted-foreground">The list of required documents for a BIS licence application varies by scheme and product. Without proper guidance, applications are often delayed due to incomplete documentation.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" /> Key Features
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(f => (
              <Card key={f.title} className="transition-transform hover:-translate-y-1 motion-reduce:transform-none">
                <CardContent className="p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-700 to-indigo-600 text-white shadow-sm">
                    <f.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-1 font-display font-semibold text-navy-900 dark:text-white">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Target users */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Users className="h-6 w-6 text-primary" /> Who Uses BISConnect
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {targetUsers.map(u => (
              <div key={u} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" aria-hidden="true" />
                <span className="text-sm">{u}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Official resources */}
        <section className="rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
          <h2 className="mb-4 font-display text-xl font-bold text-navy-900 dark:text-white">Official BIS Resources</h2>
          <p className="text-sm text-muted-foreground mb-4">
            BISConnect is a compliance assistance reference system. For official information, always refer to these sources:
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: 'BIS Official Website', desc: 'Main portal for BIS, standards, and certification', url: 'https://www.bis.gov.in/' },
              { name: 'BIS Services Portal', desc: 'Online application for BIS licences and registration', url: 'https://www.services.bis.gov.in/' },
              { name: 'BIS Care', desc: 'Consumer portal for checking BIS marks', url: 'https://www.biscare.in/' },
            ].map(r => (
              <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"
                className="group rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transform-none">
                <h3 className="mb-1 flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-primary">
                  {r.name} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </h3>
                <p className="text-xs text-muted-foreground">{r.desc}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
