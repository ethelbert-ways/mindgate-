import * as React from 'react';
import { cn } from '@/lib/utils';

const Slot = React.forwardRef<
  React.ElementRef<'span'>,
  React.ComponentPropsWithoutRef<'span'>
>((props, ref) => <span ref={ref} {...props} />);
Slot.displayName = 'Slot';

const buttonVariants = {
  default: 'bg-emerald-600 text-slate-50 hover:bg-emerald-700 dark:text-slate-50 dark:hover:bg-emerald-700',
  destructive: 'bg-red-500 text-slate-50 hover:bg-red-600 dark:text-slate-50 dark:hover:bg-red-600',
  outline: 'border border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800',
  secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-50 dark:hover:bg-slate-700',
  ghost: 'hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-50',
  link: 'text-emerald-600 underline-offset-4 hover:underline dark:text-emerald-500',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: keyof typeof buttonVariants;
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const buttonSizeVariants = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 rounded-md px-3',
  lg: 'h-11 rounded-md px-8',
  icon: 'h-10 w-10',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const className_ = cn(
      'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2',
      'disabled:cursor-not-allowed disabled:opacity-50',
      buttonVariants[variant],
      buttonSizeVariants[size],
      className,
    );
    return <Comp className={className_} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };