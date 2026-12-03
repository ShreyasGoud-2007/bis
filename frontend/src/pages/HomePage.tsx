import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Shield, FileCheck, FlaskConical, Building2, ArrowRight, CheckCircle2, ExternalLink, BookOpen, Microscope, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';

const features = [
  { icon: Search, title: 'Product Search', description: 'Find applicable Indian Standards for any product by name, category, or IS number.', to: '/products', color: 'bg-blue-50 text-blue-700' },
  { icon: BookOpen, title: 'BIS Standards', description: 'Browse IS numbers, their scope, applicable products, and official references.', to: '/standards', color: 'bg-indigo-50 text-indigo-700' },
  { icon: Microscope, title: 'Testing Requirements', description: 'Understand what tests products need to pass for BIS compliance.', to: '/testing', color: 'bg-purple-50 text-purple-700' },
  { icon: Award, title: 'Certification Guidance', description: 'Navigate ISI Mark, CRS, and other BIS certification schemes step by step.', to: '/certification', color: 'bg-green-50 text-green-700' },
  { icon: FileCheck, title: 'Document Checklist', description: 'Interactive checklist of documents required for BIS certification applications.', to: '/documents', color: 'bg-amber-50 text-amber-700' },
  { icon: Building2, title: 'Laboratory Finder', description: 'Locate BIS-recognized testing laboratories across India.', to: '/laboratories', color: 'bg-red-50 text-red-700' },
];

const steps = [
  { step: '01', title: 'Search Your Product', description: 'Enter your product name to find relevant IS standards and certification requirements.' },
  { step: '02', title: 'Review Standards', description: 'View applicable IS numbers, their scope, and what they mandate for your product category.' },
  { step: '03', title: 'Check Certification', description: 'Understand whether ISI Mark or CRS certification is mandatory or voluntary for your product.' },
  { step: '04', title: 'Prepare Documents', description: 'Use the interactive checklist to gather all required documents for your BIS application.' },
  { step: '05', title: 'Find a Lab', description: 'Locate recognized testing laboratories that can test your product against the applicable IS.' },
  { step: '06', title: 'Apply via BIS Portal', description: 'Submit your application through the official BIS Services Portal at services.bis.gov.in.' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-20 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-200 mb-6">
            <Shield className="h-4 w-4" />
            Bureau of Indian Standards – Compliance Reference System
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 leading-tight">
            BISConnect
            <span className="block text-blue-300 mt-1">Compliance Hub</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Identify applicable Indian Standards, certification requirements, testing procedures,
            and compliance pathways for your products — all in one place.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search products, IS numbers, categories…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="pl-10 h-12 text-gray-900 bg-white border-0 shadow-lg"
              />
            </div>
            <Button type="submit" size="lg" variant="navy" className="h-12 px-6 shadow-lg">
              Search
            </Button>
          </form>

          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-blue-200">
            {['Ceiling Fan', 'PVC Cable', 'Portland Cement', 'Structural Steel', 'Toys'].map(term => (
              <button
                key={term}
                onClick={() => navigate(`/products?q=${encodeURIComponent(term)}`)}
                className="hover:text-white underline underline-offset-2 transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Demo disclaimer */}
      <div className="container max-w-4xl mx-auto px-4 mt-6">
        <DemoDisclaimer />
      </div>

      {/* Features */}
      <section className="container max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">Everything You Need for BIS Compliance</h2>
          <p className="text-muted-foreground">Six modules covering the complete compliance journey.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <button key={f.to} onClick={() => navigate(f.to)} className="text-left group">
              <Card className="h-full hover:shadow-md transition-shadow border-2 hover:border-primary/20">
                <CardContent className="p-6">
                  <div className={`inline-flex rounded-lg p-3 mb-4 ${f.color}`}>
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="container max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">How BISConnect Works</h2>
            <p className="text-muted-foreground">Follow these steps from product identification to BIS certification application.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map(s => (
              <div key={s.step} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-navy-800 text-white text-sm font-bold flex items-center justify-center">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 text-white py-14 px-4 text-center">
        <div className="container max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Ready to Check Your Product?</h2>
          <p className="text-blue-200 mb-7">Search for your product and find applicable IS standards in seconds.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" className="bg-white text-navy-900 hover:bg-blue-50" onClick={() => navigate('/products')}>
              Search Products <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full">
                Visit BIS Portal <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
