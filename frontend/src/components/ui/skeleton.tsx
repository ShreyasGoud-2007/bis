import * as React from 'react';
import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-shimmer rounded-lg bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%] motion-reduce:animate-none dark:from-slate-700 dark:via-slate-600 dark:to-slate-700',
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
