import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  title?: string;
  description?: string;
  className?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = 'No results found',
  description = 'Try adjusting your search or filter criteria.',
  className,
  icon,
  actionLabel,
  onAction,
}: Props) {
  return (
    <div className={cn('mx-auto flex max-w-xl flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-sm sm:px-10', className)}>
      <div className="mb-5 rounded-2xl bg-slate-100 p-5 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        {icon ?? <SearchX className="h-10 w-10" />}
      </div>
      <h3 className="mb-2 font-display text-xl font-bold text-foreground">{title}</h3>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
      {onAction && actionLabel && (
        <Button type="button" variant="outline" className="mt-5" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
