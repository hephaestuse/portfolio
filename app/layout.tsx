import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import { preferences } from '../lib/preferences';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: 'Ahad Mohammadi — Full-stack JavaScript Developer',
  description:
    'Get to know Ahad Mohammadi, explore his work, or request a callback.',
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { locale, theme } = await preferences();
  return (
    <html
      lang={locale}
      dir={locale === 'fa' ? 'rtl' : 'ltr'}
      data-theme={theme}
    >
      <body>
        <div
          hidden
          dangerouslySetInnerHTML={{
            __html:
              '<!-- THESIS: Let real work speak for the maker. OWN-WORLD: Charcoal, warm paper, orange measurement marks. STORY: Meet the maker, open a live project, inspect a case study, request a callback. FIRST VIEWPORT: Centered cutout portrait above a typographic introduction. FORM: Software workbench, 96395586. FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md -->',
          }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
