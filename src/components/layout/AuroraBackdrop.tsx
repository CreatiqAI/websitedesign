'use client';

import dynamic from 'next/dynamic';

const Aurora = dynamic(() => import('@/components/reactbits/Aurora'), { ssr: false });

export function AuroraBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 opacity-60">
      <Aurora />
    </div>
  );
}
