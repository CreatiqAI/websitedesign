'use client';

import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost';

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string };

type Props = ButtonAsButton | ButtonAsLink;

const base =
  'inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-[transform,background,box-shadow] duration-500 will-change-transform';

const variants: Record<Variant, string> = {
  primary:
    'bg-[color:var(--gold-champagne)] text-[color:var(--ink-night)] shadow-[0_0_30px_rgba(212,178,125,0.25)] hover:bg-[color:var(--gold-ember)] hover:shadow-[0_0_40px_rgba(212,178,125,0.45)]',
  ghost:
    'border border-[color:var(--mist)] bg-transparent text-[color:var(--pearl)] hover:border-[color:var(--gold-champagne)]/60',
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(function Button(
  { variant = 'primary', className, children, ...rest },
  ref,
) {
  const cls = cn(base, variants[variant], className);
  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest;
    return (
      <Link href={href} ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...anchorRest}>
        {children}
      </Link>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
});
