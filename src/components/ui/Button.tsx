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
  'group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.12em] transition-[transform,background,box-shadow,border-color] duration-500 will-change-transform';

const variants: Record<Variant, string> = {
  primary: cn(
    'border border-[color:var(--gold-ember)]/0',
    'bg-gradient-to-br from-[color:var(--gold-champagne)] via-[color:var(--gold-ember)] to-[color:var(--gold-champagne)]',
    '[background-size:200%_100%] [background-position:0%_50%]',
    'text-[color:var(--ink-night)] shadow-[0_0_30px_rgba(212,178,125,0.25)]',
    'hover:[background-position:100%_50%] hover:shadow-[0_0_50px_rgba(212,178,125,0.55)] hover:border-[color:var(--gold-champagne)] hover:-translate-y-0.5',
  ),
  ghost: cn(
    'border border-[color:var(--mist)] bg-transparent text-[color:var(--pearl)]',
    'hover:border-[color:var(--gold-champagne)]/70 hover:text-[color:var(--gold-champagne)]',
  ),
};

const Shimmer = ({ variant }: { variant: Variant }) => {
  if (variant === 'primary') {
    return (
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
    );
  }
  // Ghost underline shimmer
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute right-8 bottom-2 left-8 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[color:var(--gold-champagne)] to-transparent transition-transform duration-700 group-hover:scale-x-100"
    />
  );
};

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(function Button(
  { variant = 'primary', className, children, ...rest },
  ref,
) {
  const cls = cn(base, variants[variant], className);
  const inner = (
    <>
      <Shimmer variant={variant} />
      <span className="relative">{children}</span>
    </>
  );
  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest;
    return (
      <Link href={href} ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...anchorRest}>
        {inner}
      </Link>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...(rest as ButtonAsButton)}>
      {inner}
    </button>
  );
});
