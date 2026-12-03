import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFoundPage() {
  return (
    <div className="container max-w-md mx-auto px-4 py-24 text-center">
      <div className="rounded-full bg-navy-50 p-5 w-fit mx-auto mb-5">
        <Shield className="h-10 w-10 text-navy-400" />
      </div>
      <h1 className="text-5xl font-bold text-navy-900 mb-2">404</h1>
      <h2 className="text-xl font-semibold mb-3">Page not found</h2>
      <p className="text-muted-foreground mb-7">This page does not exist. Use the navigation to find what you need.</p>
      <Link to="/">
        <Button className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Button>
      </Link>
    </div>
  );
}
