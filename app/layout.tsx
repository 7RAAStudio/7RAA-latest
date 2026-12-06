import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { getSiteContent } from './content';
import { languages, site } from './site-details';
import './globals.css';

const manrope = localFont({
  src: '../public/fonts/manrope-latin.woff2',
  variable: '--font-manrope',
  display: 'swap',
  weight: '400 800',
});

const barlow = localFont({
  src: '../public/fonts/barlow-condensed-black.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '900',
});

const title = '7RAA | Brand & Technology Development Company | Beyond the Seven Seas';
const socialTitle = '7RAA | Brand & Technology Development Company';

export async function generateMetadata(): Promise<Metadata> {
  const { locale, copy } = await getSiteContent();
  const canonical = locale === 'en' ? '/' : '/?lang=' + locale;
  const description = copy.metadata.description;

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
    authors: [{ name: '7RAA' }],
    alternates: {
      canonical,
      languages: { ...Object.fromEntries(languages.map(([code]) => [code, '/?lang=' + code])), 'x-default': '/' },
    },
    openGraph: {
      type: 'website',
      url: canonical,
      siteName: '7RAA',
      title: socialTitle,
      description,
      images: [{ url: '/assets/seas-social.jpg', width: 1200, height: 600, alt: '7RAA. Beyond the Seven Seas.' }],
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: ['/assets/seas-social.jpg'] },
  };
}

export const viewport: Viewport = { themeColor: '#102924' };

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { locale } = await getSiteContent();
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} className={manrope.variable + ' ' + barlow.variable}>
      <body>{children}</body>
    </html>
  );
}
