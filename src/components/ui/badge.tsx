import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = {
  default: 'bg-slate-900 text-slate-100 hover:bg-slate-900/80 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-100/80',
  secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-100/80 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-800/80',
  destructive: 'bg-red-500 text-slate-100 hover:bg-red-500/80 dark:bg-red-600 dark:text-slate-100 dark:hover:bg-red-600/80',
  outline: 'text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof badgeVariants;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(({ className, variant = 'default', ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2',
      'disabled:pointer-events-none disabled:opacity-50',
      badgeVariants[variant],
      className,
    )}
    {...props}
  />
));
Badge.displayName = 'Badge';

export { Badge, badgeVariants };