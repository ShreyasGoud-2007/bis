import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck,
  FlaskConical,
  Layers3,
  Microscope,
  Package,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { DemoDisclaimer } from '@/components/shared/DemoDisclaimer';

const features = [
  {
    icon: Search,
    title: 'Product Search',
    description: 'Find applicable Indian Standards for any product by name, category, or IS number.',
    to: '/products',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: BookOpen,
    title: 'BIS Standards',
    description: 'Browse IS numbers, their scope, applicable products, and official references.',
    to: '/standards',
    color: 'from-indigo-500 to-violet-600',
  },
  {
    icon: Microscope,
    title: 'Testing Requirements',
    description: 'Understand what tests products need to pass for BIS compliance.',
    to: '/testing',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Award,
    title: 'Certification Guidance',
    description: 'Navigate ISI Mark, CRS, and other BIS certification schemes step by step.',
    to: '/certification',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: FileCheck,
    title: 'Document Checklist',
    description: 'Interactive checklist of documents required for BIS certification applications.',
    to: '/documents',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: Building2,
    title: 'Laboratory Finder',
    description: 'Locate BIS-recognized testing laboratories across India.',
    to: '/laboratories',
    color: 'from-rose-500 to-red-600',
  },
];

const steps = [
  { step: '01', title: 'Search Your Product', description: 'Enter your product name to find relevant IS standards and certification requirements.' },
  { step: '02', title: 'Review Standards', description: 'View applicable IS numbers, their scope, and what they mandate for your product category.' },
  { step: '03', title: 'Check Certification', description: 'Understand whether ISI Mark or CRS certification is mandatory or voluntary for your product.' },
  { step: '04', title: 'Prepare Documents', description: 'Use the interactive checklist to gather all required documents for your BIS application.' },
  { step: '05', title: 'Find a Lab', description: 'Locate recognized testing laboratories that can test your product against the applicable IS.' },
  { step: '06', title: 'Apply via BIS Portal', description: 'Submit your application through the official BIS Services Portal at services.bis.gov.in.' },
];

const quickSearches = ['Ceiling Fan', 'PVC Cable', 'Portland Cement', 'Structural Steel', 'Toys'];

function useCountUp(target: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const duration = 1000;
    const startTime = performance.now();
    let frame = 0;
    const update = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * easedProgress));
      if (progress < 1) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return count;
}

function StatsStrip() {
  const [active, setActive] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const products = useCountUp(7, active);
  const standards = useCountUp(10, active);
  const modules = useCountUp(6, active);
  const laboratories = useCountUp(6, active);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: products, suffix: '+', label: 'Product records', icon: Package },
    { value: standards, suffix: '', label: 'Standards', icon: BookOpen },
    { value: modules, suffix: '', label: 'Compliance modules', icon: Layers3 },
    { value: laboratories, suffix: '', label: 'Mock lab directory', icon: FlaskConical },
  ];

  return (
    <div ref={stripRef} className="relative z-10 mx-auto -mt-8 w-full max-w-6xl px-4">
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex items-center gap-3 p-4 sm:justify-center sm:px-5 sm:py-6 ${index > 0 ? 'border-l border-slate-100 dark:border-slate-800' : ''} ${index > 1 ? 'border-t border-slate-100 dark:border-slate-800 sm:border-t-0' : ''}`}
          >
            <div className="hidden rounded-xl bg-saffron-50 p-2.5 text-saffron-700 dark:bg-saffron-500/10 dark:text-saffron-300 sm:block">
              <stat.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold leading-none tracking-tight text-navy-900 dark:text-white">
                {stat.value}{stat.suffix}
              </p>
              <p className="mt-1.5 text-xs font-medium leading-snug text-muted-foreground sm:text-sm">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/products?q=${encodeURIComponent(query.trim())}`);
    }
  }

  function searchFor(term: string) {
    navigate(`/products?q=${encodeURIComponent(term)}`);
  }

  return (
    <div className="animate-fade-in overflow-hidden">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-4 pb-16 pt-16 text-white sm:pb-24 sm:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.28)_1px,transparent_1px)] [background-size:24px_24px]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-12 h-80 w-80 rounded-full bg-saffron-500/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-44 left-1/3 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="container relative z-10 mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-100 shadow-sm backdrop-blur sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-saffron-300" aria-hidden="true" />
            AI-powered BIS compliance guide
          </div>

          <h1 className="mx-auto mb-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            BIS compliance,
            <span className="mt-1 block text-saffron-400">made clearer.</span>
          </h1>
          <p className="mx-auto mb-9 max-w-2xl text-base leading-relaxed text-blue-100 sm:mb-10 sm:text-lg md:text-xl">
            Identify applicable Indian Standards, certification requirements, testing procedures,
            and compliance pathways for your products — all in one place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-3xl flex-col gap-2 rounded-2xl border border-white/25 bg-white p-2 shadow-2xl shadow-slate-950/30 sm:flex-row sm:items-center"
          >
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <Input
                type="text"
                placeholder="Search products, IS numbers, categories…"
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label="Search products, IS numbers, or categories"
                className="h-12 rounded-xl border-0 bg-transparent pl-11 pr-3 text-base text-slate-900 shadow-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-saffron-500 focus-visible:ring-offset-0"
              />
            </div>
            <Button type="submit" size="lg" variant="accent" className="h-12 w-full shrink-0 rounded-xl px-7 sm:w-auto">
              <Search className="mr-2 h-4 w-4" aria-hidden="true" />
              Search
            </Button>
          </form>

          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <span className="mr-1 text-xs font-medium text-blue-200 sm:text-sm">Try:</span>
            {quickSearches.map(term => (
              <button
                key={term}
                type="button"
                onClick={() => searchFor(term)}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium text-white/90 shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron-300 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 sm:px-4 sm:text-sm"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      <StatsStrip />

      <div className="container mx-auto mt-8 max-w-4xl px-4">
        <DemoDisclaimer />
      </div>

      <section className="container mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-saffron-700 dark:text-saffron-300">
            One connected toolkit
          </p>
          <h2 className="mb-3 text-2xl font-bold text-navy-900 dark:text-white sm:text-3xl">
            Everything You Need for BIS Compliance
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground sm:text-base">
            Six modules covering the complete compliance journey.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => (
            <button
              key={feature.to}
              type="button"
              onClick={() => navigate(feature.to)}
              className="group animate-slide-up rounded-2xl text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 motion-reduce:animate-none motion-reduce:transition-none"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              <Card className="h-full border-slate-200/80 transition-all duration-200 group-hover:border-primary/25 dark:border-slate-700">
                <CardContent className="p-5 sm:p-6">
                  <div className="mb-5 flex items-start justify-between">
                    <div className={`inline-flex rounded-2xl bg-gradient-to-br ${feature.color} p-3.5 text-white shadow-md transition-transform duration-200 group-hover:scale-105`}>
                      <feature.icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <ArrowRight className="mt-1 h-5 w-5 -translate-x-1 text-slate-400 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-primary group-hover:opacity-100" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-bold text-navy-900 transition-colors group-hover:text-primary dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    Explore module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </CardContent>
              </Card>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 dark:bg-slate-950/60 sm:py-20">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-10 text-center sm:mb-12">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-saffron-700 dark:text-saffron-300">
              Your compliance journey
            </p>
            <h2 className="mb-3 text-2xl font-bold text-navy-900 dark:text-white sm:text-3xl">
              How BISConnect Works
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base">
              Follow these steps from product identification to BIS certification application.
            </p>
          </div>
          <ol className="relative mx-auto max-w-3xl space-y-0 before:absolute before:bottom-8 before:left-[1.375rem] before:top-6 before:w-px before:bg-slate-200 dark:before:bg-slate-700">
            {steps.map((step, index) => (
              <li key={step.step} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 pb-7 last:pb-0 sm:gap-5">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 border-navy-700 bg-white font-display text-sm font-bold text-navy-800 shadow-sm dark:border-saffron-400 dark:bg-slate-900 dark:text-saffron-300">
                  {step.step}
                </span>
                <div className="pt-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-navy-900 dark:text-white">{step.title}</h3>
                    {index === 0 && (
                      <span className="rounded-full bg-saffron-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-saffron-800 dark:bg-saffron-500/15 dark:text-saffron-300">
                        Start here
                      </span>
                    )}
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-4 py-16 text-center text-white sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-saffron-500/20 blur-3xl" />
        <div className="container relative z-10 mx-auto max-w-2xl">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-saffron-300">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mb-3 font-display text-2xl font-bold sm:text-3xl">Ready to Check Your Product?</h2>
          <p className="mb-7 text-sm leading-relaxed text-blue-100 sm:text-base">
            Search for your product and find applicable IS standards in seconds.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="accent" onClick={() => navigate('/products')} className="w-full sm:w-auto">
              Search Products <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
            <a href="https://www.bis.gov.in/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white">
                Visit BIS Portal <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
