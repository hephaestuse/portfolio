import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/vazirmatn';
import './globals.css';
import { preferences } from '../lib/preferences';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  metadataBase: new URL("https://ahadmohammadi.ir"),

  title: "Ahad Mohammadi | Full Stack JavaScript Developer",

  description:
    "Ahad Mohammadi is a Full Stack JavaScript Developer specializing in React, Next.js, TypeScript, Node.js and scalable web applications.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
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
