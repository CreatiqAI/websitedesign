import type { Metadata } from 'next';
import { PageFrame } from '@/components/layout/PageFrame';

export const metadata: Metadata = {
  title: { default: 'Lumina · 灵境 — 於靜，見光', template: '%s · 灵境' },
  description: '吉隆坡的一處身心靈療癒空間。',
};

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: 'document.documentElement.lang = "zh-CN";',
        }}
      />
      <PageFrame locale="zh">{children}</PageFrame>
    </>
  );
}
