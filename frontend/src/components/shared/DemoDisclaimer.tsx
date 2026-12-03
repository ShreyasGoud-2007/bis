import { AlertTriangle, ExternalLink } from 'lucide-react';

export function DemoDisclaimer() {
  return (
    <div className="rounded-lg border border-orange-200 bg-orange-50 p-4 flex gap-3">
      <AlertTriangle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
      <div className="text-sm text-orange-800">
        <p className="font-semibold mb-1">Demonstration Data Only</p>
        <p>
          All product, standards, and compliance information displayed is for demonstration purposes.
          It does not constitute official BIS certification advice. Always verify requirements directly
          with the Bureau of Indian Standards.
        </p>
        <div className="flex gap-3 mt-2">
          <a
            href="https://www.bis.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-orange-700 font-medium underline underline-offset-2 hover:text-orange-900"
          >
            bis.gov.in <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://www.services.bis.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-orange-700 font-medium underline underline-offset-2 hover:text-orange-900"
          >
            services.bis.gov.in <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
