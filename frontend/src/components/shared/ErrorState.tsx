import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message = 'Failed to load data. Please try again.', onRetry }: Props) {
  return (
    <div role="alert" className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl border border-rose-200/70 bg-card px-6 py-12 text-center shadow-sm dark:border-rose-900/60 sm:px-10">
      <div className="mb-5 rounded-2xl bg-rose-50 p-5 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300">
        <AlertCircle className="h-10 w-10" />
      </div>
      <h3 className="mb-2 font-display text-xl font-bold">We couldn’t load this right now</h3>
      <p className="mb-5 max-w-sm text-sm leading-relaxed text-muted-foreground">{message}</p>
      {onRetry && (
        <Button type="button" variant="outline" onClick={onRetry} className="gap-2">
          <RefreshCw className="h-4 w-4" /> Retry
        </Button>
      )}
    </div>
  );
}
