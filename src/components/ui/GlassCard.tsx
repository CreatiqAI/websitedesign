import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-[color:var(--mist)] bg-[color:var(--ink-deep)]/40 p-6 backdrop-blur-xl md:p-8',
        className,
      )}
      {...props}
    />
  );
}
