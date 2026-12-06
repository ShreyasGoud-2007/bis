import { Info } from 'lucide-react';

export function GeminiDisclaimer() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-amber-950 shadow-sm dark:border-amber-800/70 dark:bg-amber-950/30 dark:text-amber-100">
      <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
      <p className="text-sm leading-relaxed">
        AI-generated information. Verify with the official BIS portal at{' '}
          <a
            href="https://www.bis.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline underline-offset-2 hover:text-amber-800 dark:hover:text-amber-200"
          >
            bis.gov.in
          </a>.
      </p>
    </div>
  );
}
