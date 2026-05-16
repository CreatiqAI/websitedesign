import { Header } from './Header';
import { Footer } from './Footer';
import { MusicProvider } from '@/lib/music-context';
import { MusicPlayer } from './MusicPlayer';
import { AuroraBackdrop } from './AuroraBackdrop';
import { SmoothScrollProvider } from './SmoothScrollProvider';
import type { Locale } from '@/lib/i18n';

export function PageFrame({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <MusicProvider>
      <SmoothScrollProvider>
        <div className="relative min-h-screen overflow-x-hidden">
          <AuroraBackdrop />
          <Header locale={locale} />
          <main className="pt-28 md:pt-32">{children}</main>
          <Footer locale={locale} />
          <MusicPlayer locale={locale} />
        </div>
      </SmoothScrollProvider>
    </MusicProvider>
  );
}
